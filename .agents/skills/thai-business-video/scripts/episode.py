"""Create a fresh episode or inspect palette and media. Python 3.11+, ffprobe for check."""
import argparse
import csv
from fractions import Fraction
import json
from pathlib import Path
import re
import subprocess
import sys

PALETTES = {
    "signal": ("101C32", "FFF9EC", "B7ED57", "FF675F", "56CBFF", "FFCE4B"),
    "market": ("301D1C", "FFF3DB", "FFA14D", "76D8B0", "C7AEFF", "FFDB65"),
    "ledger": ("102339", "F3F8FC", "70DACC", "F5A4B9", "A1BAFF", "FFCE67"),
}
ROLES = ("ink", "paper", "actorA", "actorB", "actorC", "accent")


def luminance(code):
    if not re.fullmatch("#[0-9a-fA-F]{6}", code):
        raise ValueError(f"Expected #RRGGBB, got {code!r}")
    rgb = [int(code[i:i+2], 16) / 255 for i in (1, 3, 5)]
    linear = [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in rgb]
    return sum(a*b for a, b in zip(linear, (.2126, .7152, .0722)))


def colors(path):
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    lum = {name: luminance(code) for name, code in data["colors"].items()}
    if not data["textPairs"]:
        raise ValueError("No color pairs configured")
    failed = []
    for fore, back, minimum in data["textPairs"]:
        if not 1 <= minimum <= 21:
            raise ValueError("Contrast threshold must be 1–21")
        a, b = sorted((lum[fore], lum[back]))
        ratio = (b + .05) / (a + .05)
        print(f"{fore} on {back}  {ratio:.2f}:1  target {minimum}")
        if ratio < minimum:
            failed.append(f"{fore}/{back}")
    if failed:
        raise ValueError("Insufficient contrast for " + ", ".join(failed))


def new(args):
    root = args.folder
    if not args.title.strip() or "\n" in args.title:
        raise ValueError("Provide a one-line episode title")
    root.mkdir(exist_ok=False)
    for folder in ("research", "work", "film/assets", "out"):
        (root / folder).mkdir(parents=True)
    for name, fields in [
        ("research/claims.csv", "id,claim,type,entity,period,unit,denominator,value,formula,source_url,page_or_table,published,accessed,limitations"),
        ("work/storyboard.csv", "scene,cue,claim_ids,object,before,action,after,on_screen,source_label,sound"),
    ]:
        with (root / name).open("x", encoding="utf-8-sig", newline="") as stream:
            csv.writer(stream).writerow(fields.split(","))
    palette = {
        "name": args.palette,
        "colors": dict(zip(ROLES, ["#" + code for code in PALETTES[args.palette]])),
        "textPairs": [["ink", role, 4.5] for role in ROLES[1:]] +
                     [["paper", "ink", 4.5], ["accent", "ink", 4.5]],
    }
    path = root / "film/assets/palette.json"
    path.write_text(json.dumps(palette, indent=2) + "\n", encoding="utf-8")
    (root / "brief.md").write_text(f"""# {args.title}

## คนดูและคำถามเปิด
- คนดูและสิ่งที่ต้องตัดสินใจ
- วัตถุที่พาเรื่องและคำถามปิด
- ขอบเขตตลาดและวันตัดข้อมูล
- ข้อสรุปที่ตรวจสอบได้และสิ่งที่ยังไม่รู้

## ภาพและเสียง
- สัดส่วนภาพ ความละเอียด และ fps
- ชุดสี {args.palette} กำหนด actorA, actorB และ actorC ให้ตรงกับฝ่ายในเรื่อง
- บทอ่าน ชื่อเฉพาะ และจังหวะหยุด
- ดนตรี อารมณ์ BPM จุดเปลี่ยน แหล่งที่มาและสิทธิ์

## สิ่งที่จะส่งและจุดที่ต้องตรวจ
- ไฟล์วิดีโอ ซับ บท รายงาน และสื่อที่แก้ไขได้ตามโจทย์
- คำกล่าวอ้างที่มีข้อโต้แย้งและผลการตรวจไฟล์จริง
""", encoding="utf-8")
    colors(path)
    print(f"Planning files created in {root}")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check(args):
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-show_chapters",
         "-of", "json", str(args.video.resolve())], capture_output=True, check=True)
    data = json.loads(result.stdout)
    streams = data["streams"]
    video = next((s for s in streams if s["codec_type"] == "video"
                  and not s.get("disposition", {}).get("attached_pic")), None)
    require(video is not None, "Video stream missing")
    audio = [s for s in streams if s["codec_type"] == "audio"]
    subs = [s for s in streams if s["codec_type"] == "subtitle"]
    fps = float(Fraction(video["avg_frame_rate"]))
    duration = float(video.get("duration") or data["format"]["duration"])
    require(fps > 0 and duration > 0, "Invalid duration or frame rate")
    print(f"{video['width']}x{video['height']}  {fps:g} fps  {duration:.3f} s  "
          f"{len(audio)} audio  {len(subs)} subtitles  {len(data['chapters'])} chapters")
    require(audio or args.silent, "Audio stream missing")
    if args.subtitles:
        require(subs, "Subtitle stream missing")
    if audio and audio[0].get("duration"):
        require(abs(float(audio[0]["duration"]) - duration) <= .15,
                "First audio stream differs from video by more than 150 ms")
    for word in args.forbid:
        metadata = [data["format"].get("tags"), *[s.get("tags") for s in streams], data["chapters"]]
        require(word.casefold() not in json.dumps(metadata, ensure_ascii=False).casefold(),
                f"Unexpected metadata text: {word}")
    if args.timing:
        timeline = json.loads(args.timing.read_text(encoding="utf-8-sig"))
        require(isinstance(timeline, list) and timeline, "Empty or invalid timeline")
        cursor = 0
        for index, scene in enumerate(timeline, 1):
            start, length = scene["start"], scene["dur"]
            require(length > 0 and abs(start - cursor) <= .001, f"Scene {index} duration, gap or overlap")
            last = 0
            for cue in scene["cues"]:
                require(last <= cue["at"] < cue["end"] <= length + .001, f"Scene {index} invalid cue")
                last = cue["end"]
            cursor = start + length
        require(abs(cursor - duration) <= 1/fps + .001,
                f"Timeline ends at {cursor:.3f} s, video ends at {duration:.3f} s")
        print(f"Timeline matches {len(timeline)} scenes")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    init = sub.add_parser("new", help="Create a new, non-existing episode folder")
    init.add_argument("folder", type=Path)
    init.add_argument("--title", required=True)
    init.add_argument("--palette", choices=PALETTES, default="signal")
    palette = sub.add_parser("colors", help="Check configured solid color pairs")
    palette.add_argument("file", type=Path)
    audit = sub.add_parser("check", help="Read-only ffprobe and timing checks")
    audit.add_argument("video", type=Path)
    audit.add_argument("--timing", type=Path)
    audit.add_argument("--subtitles", action="store_true")
    audit.add_argument("--silent", action="store_true", help="Allow a silent video")
    audit.add_argument("--forbid", action="append", default=[], help="Disallow text in metadata")
    args = parser.parse_args()
    if args.command == "new":
        new(args)
    elif args.command == "colors":
        colors(args.file)
    else:
        check(args)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, TypeError, ZeroDivisionError, subprocess.CalledProcessError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        sys.exit(1)
