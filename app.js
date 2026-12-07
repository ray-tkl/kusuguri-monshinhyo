/* ===== 設問データ（ここを編集すれば項目を変更できます） ===== */
const QUESTIONS = [
    {
        title: "くすぐられる部位",
        imageCols: 6,
        options: ["頭", "耳", "首", "二の腕", "ひじ", "手の甲", "手のひら", "わき", "胸周り", "胸", "乳首", "肋骨", "脇腹", "おなか", "背中", "鼠径部", "おしり", "おしりのきわ", "太もも(外側)", "内もも", "ひざ", "ふくらはぎ", "足首", "足の甲", "足裏"]
    },
    {
        title: "くすぐられかた",
        imageCols: 4,
        options: ["フェザータッチ", "優しいこちょこちょ", "激しいこちょこちょ", "つんつんと突かれる", "耳に息を吹きかける", "優しく揉む", "ツボ入れ", "不意打ち", "舐める"]
    },
    {
        title: "雰囲気",
        imageCols: 3,
        options: ["甘く優しい", "優しいいじわる", "かなりいじわる", "いちゃいちゃ", "言葉責め", "拷問"]
    },
    {
        title: "体勢",
        imageCols: 3,
        options: ["仰向け", "うつ伏せ", "四つん這い", "横向き", "後ろから包まれる", "身動きしづらいホールド"]
    },
    {
        title: "質感",
        imageCols: 3,
        options: ["そのままの指でコチョコチョされたい", "ベビーパウダーでサラサラ触れられたい", "", "オイルでなめらかに触れられたい", "ローションでヌルヌル触れられたい"]
    },
    {
        title: "道具",
        imageCols: 3,
        options: ["羽", "小筆・化粧筆", "ブラシ", "ぐり爪", "目隠し", "口枷", "ヘッドマッサージャー/メタルシャワー", "電動ヘッドマッサージャー"]
    },
    {
        title: "拘束",
        imageCols: 3,
        options: ["人力拘束", "大の字拘束", "四つん這い拘束", "立ち拘束", "椅子拘束"]
    },
    {
        title: "着衣/脱衣",
        imageCols: 3,
        options: ["脱衣無し", "下着までOK", "全裸OK"]
    },
    {
        title: "苦しくなった時/セーフワード",
        imageCols: 3,
        options: ["やめてほしい時は必ずやめてくれる", "ギブ無しがっつりハード"]
    },
    {
        title: "快楽系",
        imageCols: 3,
        options: ["性器への接触(下着越し)", "性器への接触(直接)", "電マ", "ローター", "吸うやつ", "キス"]
    }
];

/* ===== 設問UIの描画 ===== */
const qRoot = document.getElementById("questions");
/* 各設問の状態: 0=空 / 1=チェック / 2=丸 の3値をクリックのたびに循環させる */
const STATE_MARK = ["", "✔", "○"];
const state = QUESTIONS.map(q => q.options.map(() => 0));

/* ボタンのラベル実測用（画面表示と同じフォント指定で計測する） */
const measureCtx = document.createElement("canvas").getContext("2d");
const BTN_FONT = '15.2px "Hiragino Kaku Gothic ProN","Yu Gothic","Meiryo",sans-serif'; // .95rem
/* ラベル以外に必要な幅: padding(10+10) + ボックス(14) + ラベルとの間隔(8) + border(2) + 余裕 */
const BTN_CHROME = 48;
const BTN_MIN = 90;   // 1文字ラベルでも潰れすぎない下限

function trackWidthFor(options) {
    measureCtx.font = BTN_FONT;
    const maxLabel = options.reduce((m, o) => Math.max(m, measureCtx.measureText(o).width), 0);
    return Math.max(BTN_MIN, Math.ceil(maxLabel) + BTN_CHROME);
}

QUESTIONS.forEach((q, qi) => {
    const sec = document.createElement("section");
    const h2 = document.createElement("h2");
    h2.textContent = q.title;
    sec.appendChild(h2);
    const grid = document.createElement("div");
    grid.className = "grid";
    // 最長ラベルに合わせた最小トラック幅。列数は幅に応じて auto-fill が決める
    grid.style.gridTemplateColumns =
        `repeat(auto-fill, minmax(min(${trackWidthFor(q.options)}px, 100%), 1fr))`;
    q.options.forEach((opt, oi) => {
        if (!opt) return;
        const btn = document.createElement("div");
        btn.className = "btn";
        btn.innerHTML = `<span class="lbl"></span><span class="box"></span>`;
        btn.querySelector(".lbl").textContent = opt;
        const box = btn.querySelector(".box");
        btn.addEventListener("click", () => {
            state[qi][oi] = (state[qi][oi] + 1) % STATE_MARK.length;
            box.textContent = STATE_MARK[state[qi][oi]];
            btn.classList.toggle("on", state[qi][oi] !== 0);
        });
        grid.appendChild(btn);
    });
    sec.appendChild(grid);
    qRoot.appendChild(sec);
});

/* ===== 手書き風チェック（ボックスから大きくはみ出して描画） =====
   bs=14 を基準に、左へ-2 / 下へ+14.5 / 右上へ+15,-5 まで飛び出す */
function drawHandCheck(ctx, bx, by, bs) {
    const s = (bs / 14) * 1.15;   // 少しだけ大きく
    by -= 6;                      // 6px 上へ
    ctx.save();
    ctx.strokeStyle = getComputedStyle(document.documentElement)
        .getPropertyValue("--check-color").trim();
    ctx.lineWidth = 4 * s;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(bx - 2 * s, by + 5.5 * s);
    ctx.quadraticCurveTo(bx + 1.5 * s, by + 11 * s, bx + 4.5 * s, by + 14.5 * s);
    ctx.quadraticCurveTo(bx + 8.5 * s, by + 4.5 * s, bx + 15 * s, by - 5 * s);
    ctx.stroke();
    ctx.restore();
}

/* ===== 手書き風丸（チェックボックスを囲むように描画） ===== */
function drawHandCircle(ctx, bx, by, bs) {
    const s = (bs / 14) * 1.15;
    const cx = bx + bs / 2;
    const cy = by + bs / 2;
    const rx = 8 * s;
    const ry = 8 * s;
    ctx.save();
    ctx.strokeStyle = getComputedStyle(document.documentElement)
        .getPropertyValue("--circle-color").trim();
    ctx.lineWidth = 4 * s + 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    // 始点と終点を少しずらして手書きの重ね書き感を出す
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2, false);
    ctx.stroke();
    ctx.restore();
}

/* ===== タイトル横アイコン ===== */
const iconLeft = new Image();
const iconRight = new Image();
iconLeft.src = "icon_header_L.jpg";
iconRight.src = "icon_header_R.jpg";
function waitImg(img) {
    return new Promise(resolve => {
        // 読み込み済み（成功・失敗どちらも）なら待たない。失敗済みの画像は
        // onload/onerror が二度と発火せず、生成処理が永久に止まる。
        if (img.complete) {
            resolve();
            return;
        }
        img.addEventListener("load", () => resolve(), { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
    });
}
function iconDims(img, targetH) {
    if (!img.naturalWidth || !img.naturalHeight) return null;
    return { w: targetH * (img.naturalWidth / img.naturalHeight), h: targetH };
}

/* ===== 画像生成（Canvas） ===== */
document.getElementById("gen").addEventListener("click", generate);

async function generate() {
    await Promise.all([waitImg(iconLeft), waitImg(iconRight)]);
    const name = document.getElementById("f-name").value.trim();
    const age = document.getElementById("f-age").value.trim();
    const ratio = document.getElementById("f-ratio").value.trim();
    const gender = document.getElementById("f-gender").value.trim();

    // 高解像度描画（2倍）
    const scale = 2;
    const W = 1000;
    const M = 30;                 // 外側マージン
    const cellH = 30;             // 各項目の行高
    const qHeadGap = 36;           // 設問見出しとグリッドの間隔
    const qBottomGap = 24;         // グリッドと次の設問見出しの間隔
    const noteH = 40;              // 基本情報と設問1の間の注記行の高さ
    const font = "16px 'Hiragino Kaku Gothic ProN','Yu Gothic','Meiryo',sans-serif";

    // 高さを計算
    let y = M;
    const titleLineGap = 30;          // タイトルと区切り線の間隔
    const titleH = titleLineGap * 2;  // タイトル帯（区切り線+「問診票」）の高さ
    const titleGap = 30;              // タイトル帯と基本情報の余白
    const headerRowH = 56;
    const headerH = headerRowH;       // 氏名/性別/年齢/比の1行
    let totalH = M + titleH + titleGap + headerH + 24 + noteH; // タイトル + ヘッダ + 余白 + 注記行
    QUESTIONS.forEach(q => {
        totalH += qHeadGap; // セクション見出し
        const rows = Math.ceil(q.options.length / q.imageCols);
        totalH += rows * cellH + qBottomGap;
    });
    totalH += M;
    totalH += 56; // 下部クレジット

    const canvas = document.createElement("canvas");
    canvas.width = W * scale;
    canvas.height = totalH * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, W, totalH);
    ctx.strokeStyle = "#333";
    ctx.fillStyle = "#000";
    ctx.textBaseline = "middle";

    const innerW = W - M * 2;

    // ---- タイトル帯（区切り線 + 「問診票」 + 区切り線）----
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(M, M);
    ctx.lineTo(M + innerW, M);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#000";
    ctx.font = "bold 18px 'Hiragino Kaku Gothic ProN','Yu Gothic','Meiryo',sans-serif";
    const titleText = "くすぐり問診票";
    const titleCenterX = M + innerW / 2;
    const titleY = M + titleLineGap;
    ctx.fillText(titleText, titleCenterX, titleY);
    // タイトル文字の左右にアイコンを配置
    const titleWidth = ctx.measureText(titleText).width;
    const iconH = 22, iconGap = 50;
    const dimsL = iconDims(iconLeft, iconH);
    const dimsR = iconDims(iconRight, iconH);
    if (dimsL) {
        ctx.drawImage(iconLeft, titleCenterX - titleWidth / 2 - iconGap - dimsL.w, titleY - dimsL.h / 2, dimsL.w, dimsL.h);
    }
    if (dimsR) {
        ctx.drawImage(iconRight, titleCenterX + titleWidth / 2 + iconGap, titleY - dimsR.h / 2, dimsR.w, dimsR.h);
    }
    // 以降の本文はベースライン bottom 前提（+6 などのオフセット）で組んである
    ctx.textBaseline = "bottom";

    ctx.beginPath();
    ctx.moveTo(M, M + titleH);
    ctx.lineTo(M + innerW, M + titleH);
    ctx.stroke();

    // ---- ヘッダ（氏名/性別/年齢/比）----
    const hy = M + titleH + titleGap;
    ctx.lineWidth = 1;
    ctx.strokeRect(M, hy, innerW, headerH);

    const labelW = 70;  // ラベル欄の幅。全行共通にして見た目を揃える

    // groups: [{ label, value, ratio }]。ratio は「ラベル+値」を1組とした横幅の比
    function drawHeaderRow(rowY, groups) {
        const unit = innerW / groups.reduce((s, g) => s + g.ratio, 0);

        let x = M;
        ctx.font = font;
        groups.forEach((g, i) => {
            const gw = unit * g.ratio;
            const lw = g.labelW || labelW; // 長いラベルは組ごとに幅を広げられる
            // 組の左端の仕切り線（行の先頭は外枠があるので省略）
            if (i > 0) { ctx.beginPath(); ctx.moveTo(x, rowY); ctx.lineTo(x, rowY + headerRowH); ctx.stroke(); }
            // ラベル欄
            ctx.fillStyle = "#f2f2f2";
            ctx.fillRect(x + 0.5, rowY + 0.5, lw - 1, headerRowH - 1);
            ctx.fillStyle = "#000";
            ctx.textAlign = "center";
            ctx.fillText(g.label, x + lw / 2, rowY + headerRowH / 2 + 6);
            // ラベルと値の仕切り線
            ctx.beginPath(); ctx.moveTo(x + lw, rowY); ctx.lineTo(x + lw, rowY + headerRowH); ctx.stroke();
            // 値
            ctx.textAlign = "left";
            ctx.fillText(g.value || "", x + lw + 10, rowY + headerRowH / 2 + 6);
            x += gw;
        });
    }

    // 氏名 : 性別 : 年齢 : 比 = 2 : 1 : 1 : 1
    drawHeaderRow(hy, [
        { label: "氏名", value: name, ratio: 2 },
        { label: "性別", value: gender, ratio: 1 },
        { label: "年齢", value: age, ratio: 1 },
        { label: "ぐり:ぐら", value: ratio, ratio: 1, labelW: 90 },
    ]);

    y = hy + headerH + 24;

    // ---- 注記（基本情報と設問1の間）----
    ctx.textAlign = "left";
    ctx.font = "15px 'Hiragino Kaku Gothic ProN','Yu Gothic','Meiryo',sans-serif";
    ctx.fillStyle = "#555";
    ctx.fillText("されても良いものにはチェックを、特に自らされたいものには丸をつけてください", M, y + 15);
    ctx.fillText("されたくないものは空白のままにしてください", M, y +30);
    y += noteH;

    // ---- 各設問グリッド ----
    QUESTIONS.forEach((q, qi) => {
        // 見出し
        ctx.textAlign = "left";
        ctx.font = "bold 17px 'Hiragino Kaku Gothic ProN','Yu Gothic','Meiryo',sans-serif";
        ctx.fillStyle = "#000";
        ctx.fillText(q.title, M, y + 20);
        y += qHeadGap;

        // 項目レイアウト（枠線なし）。列数は設問定義（PG指定）に従う
        const cols = q.imageCols;
        const rows = Math.ceil(q.options.length / cols);
        const gridTop = y;
        const gridH = rows * cellH;
        const colW = innerW / cols;

        // 各セル
        ctx.font = "15px 'Hiragino Kaku Gothic ProN','Yu Gothic','Meiryo',sans-serif";
        q.options.forEach((opt, oi) => {
            if (!opt) return;
            const r = Math.floor(oi / cols);
            const c = oi % cols;
            const cx = M + colW * c;
            const cy = gridTop + cellH * r;
            const mark = state[qi][oi]; // 0=空 / 1=チェック / 2=丸
            // チェックボックス
            const bs = 14;
            const bx = cx + 8;
            const by = cy + (cellH - bs) / 2 - 8;
            ctx.strokeStyle = "#333";
            ctx.lineWidth = 1.4;
            ctx.strokeRect(bx, by, bs, bs);
            if (mark === 1) drawHandCheck(ctx, bx, by, bs);
            else if (mark === 2) drawHandCircle(ctx, bx, by, bs);
            // ラベル（はみ出したチェックと重ならないよう余白を広めに取る）
            ctx.fillStyle = "#000";
            ctx.textAlign = "left";
            ctx.fillText(opt, bx + bs + 13, cy + cellH / 2);
        });

        y = gridTop + gridH + qBottomGap;
    });

    // 下部のクレジット
    ctx.font = "400 17px 'Zen Kaku Gothic New','Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif";
    ctx.fillStyle = "#8a8580";
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText("製作：れー(@ray_tkl)", W / 2, totalH - 30);

    // ---- 表示 & ダウンロード ----
    const out = document.getElementById("output");
    out.innerHTML = "";
    out.appendChild(canvas);
    const save = document.getElementById("save");
    save.href = canvas.toDataURL("image/png");
    save.download = (name || "問診票") + ".png";
    save.hidden = false;

    out.scrollIntoView({ behavior: "smooth" });
}
