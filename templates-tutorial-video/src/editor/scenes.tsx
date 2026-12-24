import React from "react";
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import {FONT} from "../theme";
import {Finger, fr, SceneSpec} from "./kit";

const cl = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

/** Types the video's name into the dialog's empty field. */
const TypeName: React.FC = () => {
  const f = useCurrentFrame();
  const name = "حفل ختام الدورة الصيفية";
  if (f < fr(6.7)) return null;
  const n = Math.floor(interpolate(f, [fr(6.97), fr(9.09)], [0, name.length], cl));
  return (
    <div style={{position: "absolute", left: 100, top: 488, width: 690, height: 84, background: "rgb(32,31,27)", direction: "rtl",
      fontFamily: FONT, fontSize: 36, fontWeight: 600, color: "#fff", lineHeight: "84px", paddingRight: 6, boxSizing: "border-box"}}>
      {name.slice(0, n)}
      <span style={{opacity: Math.floor(f / 9) % 2 ? 0 : 1, color: "#e39b4a"}}>|</span>
    </div>
  );
};

/** Covers the platform names printed on the two shape cards; the guide only speaks of how the clip was shot. */
const HidePlatforms: React.FC = () => (
  <>
    <div style={{position: "absolute", left: 505, top: 800, width: 262, height: 48, background: "rgb(55,37,27)"}} />
    <div style={{position: "absolute", left: 108, top: 780, width: 310, height: 50, background: "rgb(32,31,27)"}} />
    <div style={{position: "absolute", left: 341, top: 836, width: 20, height: 28, background: "rgb(32,31,27)"}} />
  </>
);

/** A clip tile travelling from "the device" to the video track (the file picker itself has no screenshot). */
const PickClip: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(4.5);
  const b = fr(6.46);
  if (f < a || f > b + 8) return null;
  const up = interpolate(f, [a, a + 12], [0, 1], {...cl, easing: Easing.out(Easing.back(1.4))});
  const go = interpolate(f, [b - 20, b], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const out = interpolate(f, [b, b + 7], [1, 0], cl);
  return (
    <>
      <div style={{position: "absolute", inset: 0, background: "rgba(12,6,3,0.66)", opacity: Math.min(up, 1 - go)}} />
      <div style={{position: "absolute", left: 450 - 150, top: interpolate(go, [0, 1], [1180, 1510]), width: 300, height: 230, borderRadius: 30,
        background: "linear-gradient(160deg,#e39b4a,#a35f14)", boxShadow: "0 20px 60px rgba(0,0,0,0.6)", opacity: up * out,
        transform: `scale(${up * (1 - go * 0.6)})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
        <svg width="96" height="96" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: "#fff", direction: "rtl"}}>مقطع من جهازك</div>
      </div>
    </>
  );
};

/** Red playhead being dragged to the cut point, then the split. Same px-per-second as the screenshot's ruler. */
const CutDemo: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [fr(3.38), fr(5.78)], [360, 620], {...cl, easing: Easing.inOut(Easing.cubic)});
  const t = (x - 2) / 60;
  const drag = interpolate(f, [fr(2.72), fr(3.1), fr(5.89), fr(6.29)], [0, 1, 1, 0], cl);
  const split = interpolate(f, [fr(7.69), fr(7.98)], [0, 1], cl);
  return (
    <>
      <div style={{position: "absolute", left: 490, top: 548, width: 204, height: 48, background: "rgb(28,27,23)", color: "#9a958c",
        fontFamily: "Cairo, sans-serif", fontSize: 29, lineHeight: "48px", textAlign: "center", direction: "ltr", whiteSpace: "nowrap"}}>
        {`0:${t.toFixed(1).padStart(4, "0")} / 0:58.8`}
      </div>
      <div style={{position: "absolute", left: 620 - 7, top: 908, width: 14 * split, height: 114, background: "#1c1b17"}} />
      <div style={{position: "absolute", left: x - 2.5, top: 632, width: 5, height: 393, background: "#e5484d"}} />
      <div style={{position: "absolute", left: x - 15, top: 630, width: 30, height: 30, borderRadius: "6px 6px 15px 15px", background: "#e5484d"}} />
      {drag > 0 ? <Finger x={x} y={672} o={drag} /> : null}
    </>
  );
};

/** While "playing", the preview steps through the footage visible in the other screenshots. */
const PlayPreview: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= fr(7.44)) return null;
  return (
    <>
      {/* the screenshot was taken while playing, so show the real play button until it is tapped */}
      {f < fr(3.74) ? (
        <div style={{position: "absolute", left: 702, top: 524, width: 96, height: 96, overflow: "hidden", borderRadius: "50%"}}>
          <Img src={staticFile("ed/6.jpg")} style={{position: "absolute", left: -702, top: -1167, width: 900}} />
        </div>
      ) : null}
      {["ed/10.jpg", "ed/11.jpg", "ed/9.jpg", "ed/13.jpg"].map((src, i) => {
        const s = 3.89 + i * 0.85;
        return (
          <div key={src} style={{position: "absolute", left: 316, top: 8, width: 268, height: 477, overflow: "hidden",
            opacity: interpolate(f, [fr(s), fr(s) + 6], [0, 1], cl)}}>
            <Img src={staticFile(src)} style={{position: "absolute", left: -316, top: -78, width: 900}} />
          </div>
        );
      })}
    </>
  );
};

const tab = (x: number): [number, number, number, number] => [x, 1658, 126, 112];

export const STEPS: SceneSpec[] = [
  {
    n: 1, title: "افتح محرّر الفيديو", sub: "من القائمة في أعلى الشاشة",
    shots: [{s: 0, src: "shots/1-feed.jpg", crop: 211}, {s: 2.71, src: "ed/1.jpg"}],
    cam: [{s: 1.32, x: 810, y: 70, z: 1.5}, {s: 2.81, x: 450, y: 894, z: 1}, {s: 4.26, x: 640, y: 1105, z: 1.3}],
    focus: [{s: 1.62, box: [768, 28, 84, 84]}, {s: 2.71, box: null}, {s: 5.12, box: [222, 1052, 656, 108]}],
    taps: [{s: 2.42, x: 810, y: 70}, {s: 6.02, x: 690, y: 1106}],
    captions: [{s: 1.72, text: "افتح القائمة"}, {s: 5.12, text: "اختر «محرّر الفيديو»"}],
  },
  {
    n: 2, title: "أنشئ فيديو جديدًا", sub: "واكتب له اسمًا واضحًا",
    shots: [{s: 0, src: "ed/2.jpg"}, {s: 4.21, src: "ed/3.jpg"}],
    cam: [{s: 1.37, x: 450, y: 520, z: 1.12}],
    focus: [{s: 2.37, box: [60, 470, 780, 98]}, {s: 4.21, box: null}, {s: 4.88, box: [84, 476, 732, 107]}, {s: 9.48, box: [88, 614, 724, 98]}],
    taps: [{s: 3.81, x: 450, y: 520}, {s: 5.43, x: 450, y: 530}, {s: 10.68, x: 450, y: 663}],
    captions: [{s: 2.37, text: "اضغط «فيديو جديد»"}, {s: 4.79, text: "اكتب اسم الفيديو"}, {s: 9.48, text: "ثم «التالي»"}],
    overlay: <TypeName />,
  },
  {
    n: 3, title: "اختر شكل الفيديو", sub: "طولي أو عرضي، حسب تصوير المقطع",
    shots: [{s: 0, src: "ed/4.jpg"}],
    cam: [{s: 1.76, x: 450, y: 700, z: 1.1}],
    focus: [{s: 3.52, box: [463, 480, 349, 454]}, {s: 8.86, box: [88, 480, 349, 454]}, {s: 13.91, box: [88, 970, 493, 98]}],
    taps: [{s: 4.34, x: 637, y: 700}, {s: 15.6, x: 334, y: 1019}],
    captions: [{s: 3.52, text: "طولي: إذا صُوّر المقطع طوليًا"}, {s: 8.86, text: "عرضي: إذا صُوّر المقطع عرضيًا"}, {s: 13.91, text: "اضغط «ابدأ التحرير»"}],
    overlay: <HidePlatforms />,
  },
  {
    n: 4, title: "تعرّف على الواجهة", sub: "أربعة أجزاء رئيسية",
    shots: [{s: 0, src: "ed/6.jpg"}],
    focus: [{s: 4.34, box: [155, 8, 590, 1049]}, {s: 6.93, box: [8, 1092, 884, 106]}, {s: 10.29, box: [8, 1204, 884, 432]},
      {s: 13.2, box: [8, 1264, 884, 120]}, {s: 13.9, box: [8, 1389, 884, 120]}, {s: 14.64, box: [8, 1514, 884, 120]}, {s: 15.64, box: [8, 1650, 884, 130]}],
    captions: [{s: 4.34, text: "1. شاشة المعاينة"}, {s: 6.93, text: "2. أدوات التشغيل والقصّ"}, {s: 10.29, text: "3. الخطّ الزمني"},
      {s: 13.2, text: "طبقات: الصوت • الصور • الفيديو"}, {s: 15.64, text: "4. شريط الأدوات"}],
  },
  {
    n: 5, title: "أضف مقطع الفيديو", sub: "من جهازك إلى الخطّ الزمني",
    shots: [{s: 0, src: "ed/6.jpg"}, {s: 6.66, src: "ed/8.jpg"}, {s: 9.31, src: "ed/7.jpg"}, {s: 11.17, src: "ed/8.jpg"}],
    cam: [{s: 1.17, x: 450, y: 1500, z: 1.4}, {s: 4.21, x: 450, y: 894, z: 1}],
    focus: [{s: 2.14, box: [320, 1537, 233, 74]}, {s: 4.31, box: null}, {s: 6.95, box: [298, 1086, 434, 98]}, {s: 9.31, box: [2, 818, 298, 392]},
      {s: 11.27, box: [267, 8, 365, 646]}],
    taps: [{s: 3.46, x: 436, y: 1574}],
    captions: [{s: 2.14, text: "اضغط «أضف فيديو»"}, {s: 4.41, text: "اختر المقطع من جهازك"}, {s: 6.95, text: "المقطع في الخطّ الزمني"},
      {s: 9.31, text: "البداية محجوزة لمقدّمة المعهد"}, {s: 11.27, text: "إطار باسم فرعك وموقعه"}],
    overlay: <PickClip />,
  },
  {
    n: 6, title: "أضف صورًا أو صوتًا", sub: "من زرّ «إضافة» في شريط الأدوات",
    shots: [{s: 0, src: "ed/12.jpg"}, {s: 4.72, src: "ed/8.jpg"}],
    cam: [{s: 1.86, x: 825, y: 1693, z: 1.35}, {s: 4.98, x: 450, y: 1400, z: 1}],
    focus: [{s: 3.17, box: tab(762)}, {s: 4.98, box: [30, 1330, 840, 278]}, {s: 6.49, box: [602, 1332, 262, 274]}, {s: 7.48, box: [319, 1332, 262, 274]}, {s: 8.43, box: [36, 1332, 262, 274]}],
    taps: [{s: 4.55, x: 825, y: 1693}],
    captions: [{s: 3.17, text: "اضغط «إضافة»"}, {s: 6.49, text: "فيديو: MP4 أو MOV"}, {s: 7.48, text: "صورة: صور وشعارات"}, {s: 8.43, text: "صوت: تعليق صوتي"}],
  },
  {
    n: 7, title: "قصّ المقطع", sub: "واحذف الأجزاء الزائدة",
    shots: [{s: 0, src: "ed/10.jpg"}],
    cam: [{s: 1.12, x: 470, y: 780, z: 1.32}],
    focus: [{s: 6.6, box: [402, 534, 70, 74]}, {s: 8.07, box: null}, {s: 9.53, box: [630, 917, 98, 96]}, {s: 11.19, box: [314, 534, 68, 74]}],
    taps: [{s: 7.69, x: 436, y: 571}, {s: 10.11, x: 678, y: 965}, {s: 12.38, x: 347, y: 571}],
    captions: [{s: 3, text: "اسحب المؤشّر الأحمر لمكان القصّ"}, {s: 6.6, text: "اضغط على المقصّ"}, {s: 9.53, text: "حدّد الجزء الزائد"}, {s: 11.19, text: "ثم سلّة الحذف"}],
    overlay: <CutDemo />,
  },
  {
    n: 8, title: "عدّل موضع المقطع", sub: "من أداة «تعديل»",
    shots: [{s: 0, src: "ed/9.jpg"}, {s: 3.01, src: "ed/10.jpg"}],
    cam: [{s: 3.49, x: 450, y: 1400, z: 1}],
    focus: [{s: 1.75, box: tab(612)}, {s: 3.87, box: [34, 1148, 832, 254]}, {s: 6.56, box: [34, 1472, 832, 82]}, {s: 8.62, box: [452, 1474, 413, 78]},
      {s: 11.26, box: [37, 1474, 413, 78]}, {s: 14.46, box: [313, 1584, 260, 58]}, {s: 15.76, box: [84, 1590, 150, 50]}],
    taps: [{s: 2.82, x: 675, y: 1693}],
    captions: [{s: 1.75, text: "افتح «تعديل»"}, {s: 3.87, text: "حدّد مكان المقطع في الشاشة"}, {s: 6.56, text: "اختر الملاءمة"}, {s: 8.62, text: "يملأ الإطار ويقصّ الزائد"},
      {s: 11.26, text: "أو يظهر كاملًا"}, {s: 14.46, text: "تكرار المقطع"}, {s: 15.76, text: "أو حذفه"}],
  },
  {
    n: 9, title: "اضبط الصوت", sub: "من أداة «الصوت»",
    shots: [{s: 0, src: "ed/10.jpg"}, {s: 2.98, src: "ed/9.jpg"}, {s: 10.36, src: "ed/11.jpg"}],
    cam: [{s: 3.35, x: 450, y: 1400, z: 1}],
    focus: [{s: 1.8, box: tab(462)}, {s: 3.63, box: [26, 1238, 842, 88]}, {s: 6.64, box: [707, 1362, 158, 72]}, {s: 9.76, box: [26, 1462, 842, 88]}, {s: 11.86, box: [474, 1594, 394, 48]}],
    taps: [{s: 2.79, x: 525, y: 1693}, {s: 6.94, x: 786, y: 1398}],
    captions: [{s: 1.8, text: "افتح «الصوت»"}, {s: 3.63, text: "ارفع مستوى الصوت أو اخفضه"}, {s: 6.64, text: "أو اكتمه تمامًا"}, {s: 9.76, text: "ظهور تدريجي للصوت"}, {s: 11.86, text: "واختفاء تدريجي"}],
  },
  {
    n: 10, title: "اختر الانتقال", sub: "طريقة ظهور المقطع",
    shots: [{s: 0, src: "ed/11.jpg"}, {s: 2.81, src: "ed/12.jpg"}],
    cam: [{s: 3.2, x: 450, y: 1400, z: 1}],
    focus: [{s: 1.72, box: tab(312)}, {s: 3.5, box: [34, 1410, 832, 198]}, {s: 5.56, box: [36, 1413, 407, 89]}, {s: 6.9, box: [458, 1517, 406, 89]},
      {s: 8.51, box: [36, 1517, 407, 89]}, {s: 12.19, box: [458, 1413, 406, 89]}],
    taps: [{s: 2.61, x: 375, y: 1693}],
    captions: [{s: 1.72, text: "افتح «انتقالات»"}, {s: 5.56, text: "تلاشي"}, {s: 6.9, text: "عبر الأسود"}, {s: 8.51, text: "عبر الأبيض"}, {s: 12.19, text: "بلا انتقال"}],
  },
  {
    n: 11, title: "رتّب الطبقات", sub: "من أداة «الطبقات»",
    shots: [{s: 0, src: "ed/12.jpg"}, {s: 3.61, src: "ed/13.jpg"}],
    cam: [{s: 4.03, x: 450, y: 1400, z: 1}],
    focus: [{s: 2.2, box: tab(162)}, {s: 4.45, box: [228, 1164, 160, 406]}, {s: 7.68, box: [36, 1161, 828, 125]}, {s: 9.78, box: [322, 1588, 546, 48]}],
    taps: [{s: 3.41, x: 225, y: 1693}, {s: 5.88, x: 350, y: 1367}],
    captions: [{s: 2.2, text: "افتح «الطبقات»"}, {s: 4.45, text: "حرّك الطبقة بالأسهم"}, {s: 7.68, text: "الطبقة الأعلى تظهر فوق غيرها"}],
  },
  {
    n: 12, title: "شاهد ثم صدّر", sub: "واحصل على ملف الفيديو",
    shots: [{s: 0, src: "ed/13.jpg"}, {s: 7.44, src: "ed/5.jpg"}],
    cam: [{s: 1, x: 450, y: 400, z: 1.25}, {s: 7.44, x: 138, y: 60, z: 1.45}],
    focus: [{s: 2.9, box: [704, 527, 92, 92]}, {s: 4.58, box: null}, {s: 7.93, box: [32, 14, 213, 90]}],
    taps: [{s: 3.69, x: 750, y: 572}, {s: 8.93, x: 138, y: 59}],
    captions: [{s: 2, text: "شغّل الفيديو وراجعه كاملًا"}, {s: 7.54, text: "اضغط «تصدير» أعلى الشاشة"}, {s: 11.19, text: "فيديو جاهز بصيغة MP4"}],
    overlay: <PlayPreview />,
  },
];
