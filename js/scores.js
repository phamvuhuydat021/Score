(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MedScores = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function round1(val) {
    return Math.round(val * 10) / 10;
  }

  function round2(val) {
    return Math.round(val * 100) / 100;
  }

  /* ==================== 1. NEWS2 SCORE ==================== */
  function calcNEWS2(input) {
    var rr = Number(input.rr);
    var spo2 = Number(input.spo2);
    var scale = Number(input.scale) === 2 ? 2 : 1;
    var o2 = input.o2 === 'oxygen' ? 'oxygen' : 'air';
    var sbp = Number(input.sbp);
    var hr = Number(input.hr);
    var avpu = String(input.avpu || 'A').toUpperCase();
    var temp = Number(input.temp);

    // Respiration Rate
    var sRR = 0;
    if (rr <= 8 || rr >= 25) sRR = 3;
    else if (rr >= 21) sRR = 2;
    else if (rr >= 9 && rr <= 11) sRR = 1;
    else sRR = 0;

    // SpO2
    var sSpO2 = 0;
    if (scale === 1) {
      if (spo2 <= 91) sSpO2 = 3;
      else if (spo2 <= 93) sSpO2 = 2;
      else if (spo2 <= 95) sSpO2 = 1;
      else sSpO2 = 0;
    } else {
      if (spo2 <= 83) sSpO2 = 3;
      else if (spo2 <= 85) sSpO2 = 2;
      else if (spo2 <= 87) sSpO2 = 1;
      else if (spo2 <= 92) sSpO2 = 0;
      else if (o2 === 'air') sSpO2 = 0;
      else if (spo2 <= 94) sSpO2 = 1;
      else if (spo2 <= 96) sSpO2 = 2;
      else sSpO2 = 3;
    }

    // Air or Oxygen
    var sO2 = o2 === 'oxygen' ? 2 : 0;

    // Systolic BP
    var sSBP = 0;
    if (sbp <= 90 || sbp >= 220) sSBP = 3;
    else if (sbp <= 100) sSBP = 2;
    else if (sbp <= 110) sSBP = 1;
    else sSBP = 0;

    // Pulse
    var sHR = 0;
    if (hr <= 40 || hr >= 131) sHR = 3;
    else if (hr >= 111) sHR = 2;
    else if ((hr >= 41 && hr <= 50) || (hr >= 91 && hr <= 110)) sHR = 1;
    else sHR = 0;

    // Consciousness (ACVPU)
    var sAVPU = avpu === 'A' ? 0 : 3;

    // Temperature
    var sTemp = 0;
    if (temp <= 35.0) sTemp = 3;
    else if (temp >= 39.1) sTemp = 2;
    else if ((temp >= 35.1 && temp <= 36.0) || (temp >= 38.1 && temp <= 39.0)) sTemp = 1;
    else sTemp = 0;

    var subscores = {
      rr: sRR,
      spo2: sSpO2,
      o2: sO2,
      sbp: sSBP,
      hr: sHR,
      avpu: sAVPU,
      temp: sTemp
    };

    var total = sRR + sSpO2 + sO2 + sSBP + sHR + sAVPU + sTemp;
    var hasRedFlag = [sRR, sSpO2, sO2, sSBP, sHR, sAVPU, sTemp].some(function (v) {
      return v === 3;
    });

    var riskLevel = 'low';
    var riskLabel = 'Nguy cơ thấp';
    var riskShort = 'Thấp';
    var monitorText = 'Theo dõi định kỳ tối thiểu mỗi 12 giờ';
    var escalateText = 'Tiếp tục chăm sóc thường quy';
    var action = monitorText + '. ' + escalateText + '.';

    if (total >= 7) {
      riskLevel = 'high';
      riskLabel = 'Nguy cơ cao';
      riskShort = 'Cao';
      monitorText = 'Theo dõi dấu hiệu sinh tồn liên tục';
      escalateText = 'Báo bác sĩ / đội hồi sức cấp cứu ngay, cân nhắc chuyển ICU/HDU';
      action = 'Cấp cứu khẩn! ' + monitorText + '. ' + escalateText + '.';
    } else if (total >= 5) {
      riskLevel = 'med';
      riskLabel = 'Nguy cơ trung bình';
      riskShort = 'Trung bình';
      monitorText = 'Theo dõi tối thiểu mỗi 1 giờ';
      escalateText = 'Báo bác sĩ trực đánh giá khẩn tại giường trong 30 phút, cân nhắc chuyển đơn vị theo dõi cao hơn';
      action = monitorText + '. ' + escalateText + '.';
    } else if (total >= 1 && hasRedFlag) {
      riskLevel = 'lowmed';
      riskLabel = 'Nguy cơ thấp–trung bình (Đỏ đơn thông số)';
      riskShort = 'Thấp–Trung bình (Đỏ đơn thông số)';
      monitorText = 'Theo dõi tối thiểu mỗi 1 giờ';
      escalateText = 'Báo bác sĩ trực đánh giá khẩn tại giường';
      action = 'Có thông số đạt 3 điểm: ' + monitorText + '. ' + escalateText + '.';
    } else if (total >= 1) {
      riskLevel = 'low';
      riskLabel = 'Nguy cơ thấp';
      riskShort = 'Thấp';
      monitorText = 'Theo dõi tối thiểu mỗi 4–6 giờ';
      escalateText = 'Điều dưỡng đánh giá lại và báo bác sĩ nếu diễn biến xấu';
      action = monitorText + '. ' + escalateText + '.';
    }

    return {
      total: total,
      subscores: subscores,
      hasRedFlag: hasRedFlag,
      riskLevel: riskLevel,
      riskLabel: riskLabel,
      riskShort: riskShort,
      monitorText: monitorText,
      escalateText: escalateText,
      action: action
    };
  }

  /* ==================== 2. SOFA-1 (1996) ==================== */
  function calcSOFA1(input) {
    var unit = input.unit === 'umol' ? 'umol' : 'mg';
    var resp = Number(input.resp || 0);
    var cv = Number(input.cv || 0);
    var plt = Number(input.plt);
    var bili = Number(input.bili);
    var gcs = Number(input.gcs);
    var cr = Number(input.cr);
    var uo = input.uo === '' || input.uo === null || input.uo === undefined ? 1500 : Number(input.uo);

    var sCoag = 0;
    if (plt < 20) sCoag = 4;
    else if (plt < 50) sCoag = 3;
    else if (plt < 100) sCoag = 2;
    else if (plt < 150) sCoag = 1;

    var sLiver = 0;
    if (unit === 'mg') {
      if (bili >= 12.0) sLiver = 4;
      else if (bili >= 6.0) sLiver = 3;
      else if (bili >= 2.0) sLiver = 2;
      else if (bili >= 1.2) sLiver = 1;
    } else {
      if (bili > 204) sLiver = 4;
      else if (bili >= 102) sLiver = 3;
      else if (bili >= 33) sLiver = 2;
      else if (bili >= 20) sLiver = 1;
    }

    var sCNS = 0;
    if (gcs < 6) sCNS = 4;
    else if (gcs <= 9) sCNS = 3;
    else if (gcs <= 12) sCNS = 2;
    else if (gcs <= 14) sCNS = 1;

    var sCr = 0;
    if (unit === 'mg') {
      if (cr >= 5.0) sCr = 4;
      else if (cr >= 3.5) sCr = 3;
      else if (cr >= 2.0) sCr = 2;
      else if (cr >= 1.2) sCr = 1;
    } else {
      if (cr > 440) sCr = 4;
      else if (cr >= 300) sCr = 3;
      else if (cr >= 171) sCr = 2;
      else if (cr >= 110) sCr = 1;
    }

    var sUO = 0;
    if (uo < 200) sUO = 4;
    else if (uo < 500) sUO = 3;
    var sRenal = Math.max(sCr, sUO);

    var total = resp + sCoag + sLiver + cv + sCNS + sRenal;

    var riskLevel = 'low';
    var riskLabel = 'Rối loạn nhẹ / Ổn định';
    var action = 'Tử vong ICU ước tính < 10% (nếu SOFA nền = 0). Theo dõi diễn tiến cơ quan.';

    if (total >= 15) {
      riskLevel = 'high';
      riskLabel = 'Suy đa tạng rất nặng (≥15)';
      action = 'Tử vong ICU ước tính > 80%. Can thiệp hồi sức tích cực tối đa và tiên lượng nặng.';
    } else if (total >= 13) {
      riskLevel = 'high';
      riskLabel = 'Suy đa tạng nặng (13–14)';
      action = 'Tử vong ICU ước tính ~50–60%. Nếu tăng ≥2 điểm kèm nhiễm khuẩn = Sepsis (Sepsis-3).';
    } else if (total >= 10) {
      riskLevel = 'high';
      riskLabel = 'Suy đa tạng nặng (10–12)';
      action = 'Tử vong ICU ước tính ~40–50%. Nếu tăng ≥2 điểm kèm nhiễm khuẩn = Sepsis (Sepsis-3).';
    } else if (total >= 7) {
      riskLevel = 'med';
      riskLabel = 'Rối loạn cơ quan trung bình (7–9)';
      action = 'Tử vong ICU ước tính ~15–20%. Đủ ngưỡng tăng ≥2 điểm cho tiêu chuẩn Sepsis nếu có nhiễm khuẩn.';
    } else if (total >= 2) {
      riskLevel = 'lowmed';
      riskLabel = 'Có rối loạn cơ quan (≥2)';
      action = 'Tử vong ICU ước tính < 10%. Tăng ≥ 2 điểm so với nền kèm nghi ngờ/bằng chứng nhiễm khuẩn → Đáp ứng tiêu chuẩn Sepsis (Sepsis-3).';
    }

    return {
      total: total,
      subscores: {
        resp: resp,
        coag: sCoag,
        liver: sLiver,
        cv: cv,
        cns: sCNS,
        renal: sRenal
      },
      riskLevel: riskLevel,
      riskLabel: riskLabel,
      action: action
    };
  }

  /* ==================== 3. SOFA-2 (JAMA 2025) ==================== */
  function calcSOFA2(input) {
    var unit = input.unit === 'umol' ? 'umol' : 'mg';

    var gcs = Number(input.gcs);
    var delirium = Boolean(input.delirium);
    var myoclonus = Boolean(input.myoclonus);
    var sBrain = 0;
    if (myoclonus || gcs <= 5) sBrain = 4;
    else if (gcs <= 8) sBrain = 3;
    else if (gcs <= 12) sBrain = 2;
    else if (gcs <= 14 || delirium) sBrain = 1;
    else sBrain = 0;

    var metric = input.respMetric === 'sf' ? 'sf' : 'pf';
    var ratio = Number(input.ratio);
    var advResp = Boolean(input.advResp);
    var ecmo = Boolean(input.ecmo);
    var sResp = 0;
    var cappedBySupport = false;

    if (ecmo) {
      sResp = 4;
    } else {
      var rawResp = 0;
      if (metric === 'pf') {
        if (ratio <= 75) rawResp = 4;
        else if (ratio <= 150) rawResp = 3;
        else if (ratio <= 225) rawResp = 2;
        else if (ratio <= 300) rawResp = 1;
      } else {
        if (ratio <= 120) rawResp = 4;
        else if (ratio <= 200) rawResp = 3;
        else if (ratio <= 250) rawResp = 2;
        else if (ratio <= 300) rawResp = 1;
      }
      if (rawResp >= 3 && !advResp) {
        sResp = 2;
        cappedBySupport = true;
      } else {
        sResp = rawResp;
      }
    }

    var map = Number(input.map);
    var neEpi = Number(input.neEpi || 0);
    var otherVaso = Boolean(input.otherVaso);
    var mcs = Boolean(input.mcs);
    var sCV = 0;
    if (mcs) {
      sCV = 4;
    } else if (neEpi > 0.4 || (neEpi > 0.2 && otherVaso)) {
      sCV = 4;
    } else if (neEpi > 0.2 || (neEpi > 0 && otherVaso)) {
      sCV = 3;
    } else if (neEpi > 0 || otherVaso) {
      sCV = 2;
    } else if (map < 70) {
      sCV = 1;
    } else {
      sCV = 0;
    }

    var bili = Number(input.bili);
    var sLiver = 0;
    if (unit === 'mg') {
      if (bili > 12.0) sLiver = 4;
      else if (bili > 6.0) sLiver = 3;
      else if (bili > 3.0) sLiver = 2;
      else if (bili > 1.2) sLiver = 1;
    } else {
      if (bili > 205) sLiver = 4;
      else if (bili > 102.6) sLiver = 3;
      else if (bili > 51.3) sLiver = 2;
      else if (bili > 20.6) sLiver = 1;
    }

    var cr = Number(input.cr);
    var uoTier = Number(input.uoTier || 0);
    var rrt = Boolean(input.rrt);
    var sKidney = 0;
    if (rrt) {
      sKidney = 4;
    } else {
      var sCr = 0;
      if (unit === 'mg') {
        if (cr > 3.5) sCr = 3;
        else if (cr > 2.0) sCr = 2;
        else if (cr > 1.2) sCr = 1;
      } else {
        if (cr > 300) sCr = 3;
        else if (cr > 170) sCr = 2;
        else if (cr > 110) sCr = 1;
      }
      sKidney = Math.max(sCr, uoTier);
    }

    var plt = Number(input.plt);
    var sHemo = 0;
    if (plt <= 50) sHemo = 4;
    else if (plt <= 80) sHemo = 3;
    else if (plt <= 100) sHemo = 2;
    else if (plt <= 150) sHemo = 1;

    var total = sBrain + sResp + sCV + sLiver + sKidney + sHemo;

    var riskLevel = 'low';
    var riskLabel = 'Ổn định / Nhẹ';
    var action = 'Chưa có rối loạn cơ quan đáng kể theo SOFA-2. Tiếp tục theo dõi chuẩn.';

    if (total >= 12) {
      riskLevel = 'high';
      riskLabel = 'Suy đa tạng nặng (≥12)';
      action = 'Nguy cơ tử vong ICU rất cao theo dữ liệu JAMA 2025. Cần theo dõi và hồi sức đa cơ quan tích cực.';
    } else if (total >= 6) {
      riskLevel = 'med';
      riskLabel = 'Suy cơ quan trung bình–nặng (6–11)';
      action = 'Rối loạn chức năng cơ quan rõ rệt. Đánh giá đáp ứng điều trị hồi sức, vận mạch và hỗ trợ tạng mỗi ngày.';
    } else if (total >= 2) {
      riskLevel = 'lowmed';
      riskLabel = 'Rối loạn cơ quan (≥2)';
      action = 'Tăng ≥ 2 điểm so với nền kèm nhiễm khuẩn gợi ý Sepsis. Lưu ý kiểm tra các tiêu chí mới của SOFA-2 (HFNC/NIV, sảng, liều NE+Epi, RRT).';
    }

    return {
      total: total,
      cappedBySupport: cappedBySupport,
      subscores: {
        brain: sBrain,
        resp: sResp,
        cv: sCV,
        liver: sLiver,
        kidney: sKidney,
        hemo: sHemo
      },
      riskLevel: riskLevel,
      riskLabel: riskLabel,
      action: action
    };
  }

  /* ==================== 4. ROX INDEX (HFNC) ==================== */
  function calcROX(input) {
    var spo2 = Number(input.spo2);
    var fio2 = Number(input.fio2);
    var rr = Number(input.rr);
    var hours = String(input.hours || '2');
    var flow = Number(input.flow || 50);
    var prevRox = input.prevRox === '' || input.prevRox === null || input.prevRox === undefined ? null : Number(input.prevRox);

    var fio2Dec = fio2 / 100;
    var rawSF = spo2 / fio2Dec;
    var sfRatio = round1(rawSF);
    var rox = round2(rawSF / rr);

    var failCutoff = 3.85;
    var timeLabel = '12 giờ';
    if (hours === '2') {
      failCutoff = 2.85;
      timeLabel = '2 giờ';
    } else if (hours === '6') {
      failCutoff = 3.47;
      timeLabel = '6 giờ';
    } else if (hours === '12') {
      failCutoff = 3.85;
      timeLabel = '12 giờ';
    } else {
      failCutoff = 3.85;
      timeLabel = 'Theo dõi nối tiếp';
    }

    var riskLevel = 'low';
    var riskLabel = 'Nguy cơ NKQ thấp (Thành công)';
    var prognosis = '';
    var action = '';

    if (rox >= 4.88) {
      riskLevel = 'low';
      riskLabel = 'Nguy cơ NKQ thấp (Thành công)';
      prognosis = 'ROX ≥ 4.88 tại mốc ' + timeLabel + ' dự báo đáp ứng tốt với thở HFNC, nguy cơ phải đặt nội khí quản thấp.';
      action = 'Tiếp tục duy trì HFNC. Theo dõi lâm sàng định kỳ; khi SpO₂ ổn định có thể giảm dần FiO₂ trước (duy trì SpO₂ mục tiêu), sau đó mới giảm dần lưu lượng (Flow).';
    } else if (rox >= failCutoff) {
      riskLevel = 'lowmed';
      riskLabel = 'Vùng theo dõi sát (Chưa rõ)';
      prognosis = 'ROX nằm trong vùng xám (' + failCutoff + ' đến < 4.88 tại mốc ' + timeLabel + '). Tiên lượng chưa rõ ràng, cần đánh giá lại sau 1–2 giờ.';
      action = 'Chưa vội kết luận thất bại. Kiểm tra độ khít gọng mũi, cân nhắc tăng lưu lượng HFNC (lên 50–60 L/phút nếu dung nạp), tối ưu điều trị nguyên nhân và đánh giá công thở + tính lại ROX sau 1–2 giờ.';
    } else {
      riskLevel = 'high';
      riskLabel = 'Nguy cơ đặt NKQ cao (Thất bại)';
      prognosis = 'ROX < ' + failCutoff + ' tại mốc ' + timeLabel + ' dự báo nguy cơ cao thất bại HFNC và cần đặt nội khí quản.';
      action = 'Cảnh báo thất bại HFNC! Trì hoãn đặt nội khí quản làm tăng nguy cơ tử vong. Khẩn trương đánh giá dấu hiệu gắng sức hô hấp, khí máu ĐM và chuẩn bị đặt nội khí quản / hội chẩn ICU ngay.';
    }

    var trendText = '';
    if (prevRox !== null && !isNaN(prevRox) && prevRox > 0) {
      var delta = round2(rox - prevRox);
      if (delta >= 0.5) trendText = 'Xu hướng TĂNG tốt (ΔROX = +' + delta + ' so với ' + prevRox + ') → Đáp ứng cải thiện.';
      else if (delta > 0) trendText = 'Xu hướng tăng nhẹ (ΔROX = +' + delta + ' so với ' + prevRox + ') → Tiếp tục theo dõi sát.';
      else if (delta === 0) trendText = 'Chỉ số ROX không đổi (ΔROX = 0 so với ' + prevRox + ') → Đánh giá thêm công thở.';
      else {
        trendText = 'Xu hướng GIẢM (ΔROX = ' + delta + ' so với ' + prevRox + ') → Cảnh báo diễn biến xấu / nguy cơ thất bại HFNC.';
        if (riskLevel === 'lowmed') riskLevel = 'med';
      }
    }

    return {
      rox: rox,
      sfRatio: sfRatio,
      failCutoff: failCutoff,
      timeLabel: timeLabel,
      flow: flow,
      riskLevel: riskLevel,
      riskLabel: riskLabel,
      prognosis: prognosis,
      action: action,
      trendText: trendText
    };
  }

  /* ==================== 5. ABG ANALYZER ==================== */
  function analyzeABG(input) {
    var ph = Number(input.ph);
    var paco2 = Number(input.paco2);
    var hco3 = Number(input.hco3);
    var pao2 = Number(input.pao2);
    var fio2 = Number(input.fio2 || 21);
    var lactate = input.lactate === '' || input.lactate === null || input.lactate === undefined ? null : Number(input.lactate);
    var na = Number(input.na || 140);
    var cl = Number(input.cl || 104);
    var alb = Number(input.alb || 4.0);
    var age = Number(input.age || 50);
    var chronic = input.chronic === 'chronic' ? 'chronic' : 'acute';

    var hFromPH = Math.pow(10, 9 - ph);
    var hFromEq = (24 * paco2) / hco3;
    var hDiff = Math.abs(hFromPH - hFromEq);
    var consistent = hDiff <= 5.5;
    var predictedPH = round2(6.1 + Math.log10(hco3 / (0.03 * paco2)));

    var ag = round1(na - (cl + hco3));
    var agCorr = round1(ag + 2.5 * (4.0 - alb));
    var highAG = agCorr > 12;

    var primaryTitle = '';
    var disorderDesc = '';
    var compDesc = '';
    var mixedFlags = [];
    var riskLevel = 'low';

    var phLow = ph < 7.35;
    var phHigh = ph > 7.45;
    var co2High = paco2 > 45;
    var co2Low = paco2 < 35;
    var hco3Low = hco3 < 22;
    var hco3High = hco3 > 26;

    if (phLow) {
      riskLevel = ph < 7.20 ? 'high' : 'med';
      if (co2High && hco3Low) {
        primaryTitle = 'Toan hỗn hợp (Toan hô hấp + Toan chuyển hóa)';
        disorderDesc = 'pH giảm (<7.35) kèm tăng PaCO₂ (>45) và giảm HCO₃⁻ (<22) cùng lúc.';
        compDesc = 'Không có bù trừ hiệu quả vì cả hai hệ hô hấp và chuyển hóa đều đẩy pH về phía toan.';
      } else if (co2High) {
        primaryTitle = 'Toan hô hấp' + (chronic === 'chronic' ? ' mạn' : ' cấp');
        disorderDesc = 'pH < 7.35 với PaCO₂ tăng (>45 mmHg).';
        var expHCO3 = chronic === 'chronic' ? 24 + 0.35 * (paco2 - 40) : 24 + 0.1 * (paco2 - 40);
        var expLow = round1(expHCO3 - 2);
        var expHigh = round1(expHCO3 + 2);
        if (hco3 < expLow) {
          compDesc = 'HCO₃⁻ kỳ vọng: ' + expLow + '–' + expHigh + ' mmol/L. Thực tế (' + hco3 + ') thấp hơn → Phối hợp Toan chuyển hóa.';
          mixedFlags.push('Kèm Toan chuyển hóa');
        } else if (hco3 > expHigh) {
          compDesc = 'HCO₃⁻ kỳ vọng: ' + expLow + '–' + expHigh + ' mmol/L. Thực tế (' + hco3 + ') cao hơn → Phối hợp Kiềm chuyển hóa.';
          mixedFlags.push('Kèm Kiềm chuyển hóa');
        } else {
          compDesc = 'Thận bù trừ phù hợp (HCO₃⁻ kỳ vọng ' + expLow + '–' + expHigh + ' mmol/L).';
        }
      } else if (hco3Low) {
        primaryTitle = 'Toan chuyển hóa' + (highAG ? ' tăng Anion Gap' : ' không tăng Anion Gap');
        disorderDesc = 'pH < 7.35 với HCO₃⁻ giảm (<22 mmol/L).';
        var winterCenter = 1.5 * hco3 + 8;
        var wLow = round1(winterCenter - 2);
        var wHigh = round1(winterCenter + 2);
        if (paco2 > wHigh) {
          compDesc = 'Winter kỳ vọng PaCO₂: ' + wLow + '–' + wHigh + ' mmHg. Thực tế (' + paco2 + ') cao hơn → Phối hợp Toan hô hấp.';
          mixedFlags.push('Kèm Toan hô hấp');
        } else if (paco2 < wLow) {
          compDesc = 'Winter kỳ vọng PaCO₂: ' + wLow + '–' + wHigh + ' mmHg. Thực tế (' + paco2 + ') thấp hơn → Phối hợp Kiềm hô hấp.';
          mixedFlags.push('Kèm Kiềm hô hấp');
        } else {
          compDesc = 'Phổi bù trừ đủ theo công thức Winter (PaCO₂ kỳ vọng ' + wLow + '–' + wHigh + ' mmHg).';
        }
      } else {
        primaryTitle = 'Toan máu nhẹ / Chưa điển hình';
        disorderDesc = 'pH < 7.35 nhưng PaCO₂ và HCO₃⁻ ở vùng ranh giới.';
        compDesc = 'Cần đối chiếu diễn tiến lâm sàng và khoảng trống Anion.';
      }
    } else if (phHigh) {
      riskLevel = ph > 7.55 ? 'high' : 'med';
      if (co2Low && hco3High) {
        primaryTitle = 'Kiềm hỗn hợp (Kiềm hô hấp + Kiềm chuyển hóa)';
        disorderDesc = 'pH tăng (>7.45) kèm giảm PaCO₂ (<35) và tăng HCO₃⁻ (>26) cùng lúc.';
        compDesc = 'Cả hai cơ chế hô hấp và chuyển hóa đều gây kiềm máu.';
      } else if (co2Low) {
        primaryTitle = 'Kiềm hô hấp' + (chronic === 'chronic' ? ' mạn' : ' cấp');
        disorderDesc = 'pH > 7.45 với PaCO₂ giảm (<35 mmHg).';
        var expHco3Alk = chronic === 'chronic' ? 24 - 0.4 * (40 - paco2) : 24 - 0.2 * (40 - paco2);
        var aLow = round1(expHco3Alk - 2);
        var aHigh = round1(expHco3Alk + 2);
        if (hco3 < aLow) {
          compDesc = 'HCO₃⁻ kỳ vọng: ' + aLow + '–' + aHigh + ' mmol/L. Thực tế thấp hơn → Phối hợp Toan chuyển hóa.';
          mixedFlags.push('Kèm Toan chuyển hóa');
        } else if (hco3 > aHigh) {
          compDesc = 'HCO₃⁻ kỳ vọng: ' + aLow + '–' + aHigh + ' mmol/L. Thực tế cao hơn → Phối hợp Kiềm chuyển hóa.';
          mixedFlags.push('Kèm Kiềm chuyển hóa');
        } else {
          compDesc = 'Thận bù trừ phù hợp (HCO₃⁻ kỳ vọng ' + aLow + '–' + aHigh + ' mmol/L).';
        }
      } else if (hco3High) {
        primaryTitle = 'Kiềm chuyển hóa';
        disorderDesc = 'pH > 7.45 với HCO₃⁻ tăng (>26 mmol/L).';
        var expCo2Alk = 0.7 * (hco3 - 24) + 40;
        var cLow = round1(expCo2Alk - 2);
        var cHigh = round1(expCo2Alk + 2);
        if (paco2 > cHigh) {
          compDesc = 'PaCO₂ kỳ vọng: ' + cLow + '–' + cHigh + ' mmHg. Thực tế cao hơn → Phối hợp Toan hô hấp.';
          mixedFlags.push('Kèm Toan hô hấp');
        } else if (paco2 < cLow) {
          compDesc = 'PaCO₂ kỳ vọng: ' + cLow + '–' + cHigh + ' mmHg. Thực tế thấp hơn → Phối hợp Kiềm hô hấp.';
          mixedFlags.push('Kèm Kiềm hô hấp');
        } else {
          compDesc = 'Phổi bù trừ phù hợp (PaCO₂ kỳ vọng ' + cLow + '–' + cHigh + ' mmHg).';
        }
      } else {
        primaryTitle = 'Kiềm máu nhẹ / Chưa điển hình';
        disorderDesc = 'pH > 7.45 nhưng PaCO₂ và HCO₃⁻ ở vùng ranh giới.';
        compDesc = 'Đối chiếu lâm sàng và điện giải đồ.';
      }
    } else {
      if (!co2High && !co2Low && !hco3Low && !hco3High) {
        if (highAG) {
          primaryTitle = 'pH bình thường nhưng TĂNG Anion Gap (AG hiệu chỉnh = ' + agCorr + ')';
          disorderDesc = 'pH, PaCO₂, HCO₃⁻ bình thường nhưng có toan chuyển hóa tăng AG ẩn (hoặc kèm kiềm chuyển hóa).';
          compDesc = 'Luôn kiểm tra Delta-Delta khi AG hiệu chỉnh > 12 mEq/L.';
          riskLevel = 'lowmed';
        } else {
          primaryTitle = 'Khí máu toan-kiềm bình thường';
          disorderDesc = 'pH (7.35–7.45), PaCO₂ (35–45) và HCO₃⁻ (22–26) trong giới hạn sinh lý.';
          compDesc = 'Không ghi nhận rối loạn toan-kiềm.';
          riskLevel = 'low';
        }
      } else if ((co2High && hco3High) || (co2Low && hco3Low)) {
        riskLevel = 'lowmed';
        if (ph < 7.40) {
          primaryTitle = co2High ? 'Toan hô hấp bù trừ hoàn toàn (hoặc hỗn hợp)' : 'Toan chuyển hóa bù trừ hoàn toàn (hoặc hỗn hợp)';
        } else {
          primaryTitle = co2Low ? 'Kiềm hô hấp bù trừ hoàn toàn (hoặc hỗn hợp)' : 'Kiềm chuyển hóa bù trừ hoàn toàn (hoặc hỗn hợp)';
        }
        disorderDesc = 'pH nằm trong 7.35–7.45 nhưng PaCO₂ và HCO₃⁻ cùng lệch một phía. Bù trừ sinh lý hiếm khi đưa pH về hoàn toàn 7.40.';
        compDesc = 'Xác định rối loạn nguyên phát dựa theo xu hướng pH (<7.40 hướng toan, >7.40 hướng kiềm) và bệnh sử.';
      } else if ((co2High && hco3Low) || (co2Low && hco3High)) {
        riskLevel = 'med';
        primaryTitle = 'Rối loạn toan–kiềm hỗn hợp (pH cân bằng giả)';
        disorderDesc = 'pH nằm trong 7.35–7.45 nhưng PaCO₂ và HCO₃⁻ lệch bất thường theo hai hướng đối nghịch.';
        compDesc = 'Gợi ý hai rối loạn nguyên phát trái chiều xảy ra đồng thời (vd: Toan chuyển hóa + Kiềm hô hấp).';
      } else {
        riskLevel = 'lowmed';
        if (co2High || co2Low) {
          primaryTitle = (co2High ? 'Toan hô hấp' : 'Kiềm hô hấp') + (chronic === 'chronic' ? ' mạn' : ' cấp') + ' bù trừ (pH 7.35–7.45)';
          disorderDesc = 'pH vẫn trong giới hạn 7.35–7.45 nhưng PaCO₂ lệch ngưỡng (' + paco2 + ' mmHg).';
          compDesc = 'HCO₃⁻ trong giới hạn bình thường có thể phù hợp bù trừ cấp tính nhẹ hoặc giai đoạn sớm; đối chiếu diễn tiến lâm sàng.';
        } else {
          primaryTitle = (hco3Low ? 'Toan chuyển hóa' : 'Kiềm chuyển hóa') + ' bù trừ / nhẹ (pH 7.35–7.45)';
          disorderDesc = 'pH vẫn trong giới hạn 7.35–7.45 nhưng HCO₃⁻ lệch ngưỡng (' + hco3 + ' mmol/L).';
          compDesc = 'PaCO₂ còn trong vùng bình thường (35–45 mmHg); kiểm tra thêm Anion Gap và diễn tiến lâm sàng.';
        }
      }
    }

    var agDesc = 'AG = ' + ag + ' mEq/L · AG hiệu chỉnh (Alb ' + alb + ' g/dL) = ' + agCorr + ' mEq/L';
    if (highAG) {
      var deltaGap = round1(agCorr - 12);
      var deltaHco3 = round1(24 - hco3);
      var corrHco3 = round1(hco3 + deltaGap);
      if (deltaHco3 > 0.5) {
        var deltaRatio = round2(deltaGap / deltaHco3);
        var ratioText = '';
        if (deltaRatio < 0.4) ratioText = 'Tỷ số Δ/Δ < 0.4 → Toan chuyển hóa không tăng AG (NAGMA) là chính hoặc kết hợp HAGMA.';
        else if (deltaRatio < 0.8) ratioText = 'Tỷ số Δ/Δ = 0.4–0.8 → Toan chuyển hóa hỗn hợp (HAGMA + NAGMA).';
        else if (deltaRatio <= 2.0) ratioText = 'Tỷ số Δ/Δ = 0.8–2.0 → Toan chuyển hóa tăng AG (HAGMA) đơn thuần.';
        else ratioText = 'Tỷ số Δ/Δ > 2.0 → HAGMA kèm Kiềm chuyển hóa phối hợp (hoặc tiền sử toan hô hấp mạn).';
        agDesc += ' → TĂNG AG! ΔAG/ΔHCO₃⁻ = ' + deltaRatio + ' (HCO₃⁻ hiệu chỉnh = ' + corrHco3 + '). ' + ratioText;
      } else {
        agDesc += ' → TĂNG AG rõ dù HCO₃⁻ chưa giảm thấp (HCO₃⁻ hiệu chỉnh = ' + corrHco3 + ' mmol/L → gợi ý kèm Kiềm chuyển hóa hoặc Toan hô hấp mạn).';
      }
    } else {
      agDesc += ' (Bình thường ≤ 12 mEq/L).';
    }

    var pf = Math.round(pao2 / (fio2 / 100));
    var pAO2 = round1((fio2 / 100) * (760 - 47) - paco2 / 0.8);
    var aaGrad = round1(pAO2 - pao2);
    var aaMax = round1(age / 4 + 4);

    var o2Status = 'PaO₂ bình thường';
    if (pao2 < 40) {
      o2Status = 'Giảm oxy máu NẶNG (PaO₂ < 40 mmHg)';
      riskLevel = 'high';
    } else if (pao2 < 60) {
      o2Status = 'Suy hô hấp giảm oxy máu trung bình (PaO₂ 40–59 mmHg)';
      if (riskLevel === 'low' || riskLevel === 'lowmed') riskLevel = 'med';
    } else if (pao2 < 80) {
      o2Status = 'Giảm oxy máu nhẹ (PaO₂ 60–79 mmHg)';
      if (riskLevel === 'low') riskLevel = 'lowmed';
    } else if (pao2 > 120) {
      o2Status = 'Tăng oxy máu (Hyperoxia, PaO₂ > 120 mmHg)';
    }

    var pfText = 'P/F = ' + pf + ' mmHg';
    if (pf <= 100) pfText += ' (Giảm oxy máu nặng, ngưỡng ARDS nặng)';
    else if (pf <= 200) pfText += ' (Giảm oxy máu trung bình, ngưỡng ARDS TB)';
    else if (pf <= 300) pfText += ' (Giảm oxy máu nhẹ, ngưỡng ARDS nhẹ)';
    else if (pf <= 400) pfText += ' (Giảm nhẹ trao đổi khí)';
    else pfText += ' (Bình thường > 400)';

    var aaText = fio2 <= 21
      ? ('A-a Gradient = ' + aaGrad + ' mmHg (Giới hạn khí trời theo tuổi ' + age + 't: ≤ ' + aaMax + ' mmHg) → ' + (aaGrad > aaMax ? 'Tăng A-a (bất xứng V/Q, shunt hoặc rối loạn khuếch tán)' : 'A-a bình thường (giảm oxy nếu có chủ yếu do giảm thông khí phế nang)'))
      : ('A-a Gradient = ' + aaGrad + ' mmHg (Lưu ý: ngưỡng ≤ ' + aaMax + ' mmHg chỉ chuẩn khi thở khí trời FiO₂ 21%; khi thở FiO₂ ' + fio2 + '% A-a bình thường sẽ cao hơn).');

    var lactText = '';
    if (lactate !== null && !isNaN(lactate)) {
      if (lactate >= 4.0) {
        lactText = 'Lactate = ' + lactate + ' mmol/L (Tăng nặng ≥ 4.0 — cảnh báo giảm tưới máu mô / sốc).';
        riskLevel = 'high';
      } else if (lactate >= 2.0) {
        lactText = 'Lactate = ' + lactate + ' mmol/L (Tăng nhẹ–vừa ≥ 2.0 mmol/L).';
        if (riskLevel === 'low') riskLevel = 'lowmed';
      } else {
        lactText = 'Lactate = ' + lactate + ' mmol/L (Bình thường < 2.0).';
      }
    }

    var riskBadgeMap = {
      low: 'Bình thường',
      lowmed: 'Cần lưu ý',
      med: 'Rối loạn rõ',
      high: 'Nguy kịch'
    };

    return {
      consistent: consistent,
      hDiff: round1(hDiff),
      predictedPH: predictedPH,
      primaryTitle: primaryTitle,
      disorderDesc: disorderDesc,
      compDesc: compDesc,
      mixedFlags: mixedFlags,
      ag: ag,
      agCorr: agCorr,
      highAG: highAG,
      agDesc: agDesc,
      pf: pf,
      pfText: pfText,
      o2Status: o2Status,
      aaGrad: aaGrad,
      aaMax: aaMax,
      aaText: aaText,
      lactText: lactText,
      riskLevel: riskLevel,
      riskLabel: riskBadgeMap[riskLevel] || 'Đánh giá'
    };
  }

  /* ==================== 6. SIRS SCORE ==================== */
  function calcSIRS(input) {
    var temp = Number(input.temp);
    var hr = Number(input.hr);
    var rr = Number(input.rr);
    var paco2 = input.paco2 === '' || input.paco2 === null || input.paco2 === undefined ? null : Number(input.paco2);
    var wbc = Number(input.wbc);
    var bands = Number(input.bands || 0);
    var infection = Boolean(input.infection);

    var cTemp = temp > 38.0 || temp < 36.0 ? 1 : 0;
    var cHR = hr > 90 ? 1 : 0;
    var cResp = rr > 20 || (paco2 !== null && !isNaN(paco2) && paco2 < 32) ? 1 : 0;
    var cWBC = wbc > 12.0 || wbc < 4.0 || bands > 10 ? 1 : 0;

    var total = cTemp + cHR + cResp + cWBC;
    var positive = total >= 2;

    var riskLevel = 'low';
    var riskLabel = 'Âm tính (< 2 tiêu chuẩn)';
    var action = 'Chưa đủ tiêu chuẩn hội chứng đáp ứng viêm hệ thống (SIRS). Tiếp tục theo dõi diễn tiến lâm sàng.';

    if (positive && infection) {
      riskLevel = 'high';
      riskLabel = 'SIRS (+) + Nhiễm khuẩn';
      action = 'Đạt tiêu chuẩn SIRS (≥2) kèm nghi ngờ/bằng chứng nhiễm khuẩn (Sepsis theo định nghĩa cũ Sepsis-1/2). Khuyến cáo đánh giá ngay SOFA hoặc SOFA-2 để xác định rối loạn chức năng cơ quan theo Sepsis-3.';
    } else if (positive) {
      riskLevel = 'med';
      riskLabel = 'SIRS Dương tính (≥ 2)';
      action = 'Đạt tiêu chuẩn SIRS (≥2/4). Tìm nguyên nhân gây đáp ứng viêm (nhiễm khuẩn hoặc không nhiễm khuẩn như viêm tụy cấp, chấn thương, bỏng, hậu phẫu, thuyên tắc phổi).';
    }

    return {
      total: total,
      positive: positive,
      subscores: { temp: cTemp, hr: cHR, resp: cResp, wbc: cWBC },
      riskLevel: riskLevel,
      riskLabel: riskLabel,
      action: action
    };
  }

  /* ==================== 2. MEWS2 (MATERNAL - PREGNANCY) ==================== */
  function calcMEWS2(input) {
    var rr = Number(input.rr);
    var spo2 = Number(input.spo2);
    var temp = Number(input.temp);
    var hr = Number(input.hr);
    var sbp = Number(input.sbp);
    var dbp = Number(input.dbp);
    var o2 = input.o2 === 'oxygen' ? 'oxygen' : 'air';
    var avpu = String(input.avpu || 'A').toUpperCase();
    var obsAlert = Boolean(input.obsAlert);

    var sRR = 0;
    if (rr <= 6 || rr >= 25) sRR = 2;
    else if ((rr >= 7 && rr <= 8) || (rr >= 22 && rr <= 24)) sRR = 1;

    var sSpO2 = 0;
    if (spo2 <= 92) sSpO2 = 2;
    else if (spo2 <= 94) sSpO2 = 1;

    var sTemp = 0;
    if (temp <= 34.8 || temp >= 37.6) sTemp = 2;
    else if ((temp >= 34.9 && temp <= 35.5) || (temp >= 37.3 && temp <= 37.5)) sTemp = 1;

    var sHR = 0;
    if (hr <= 62 || hr >= 122) sHR = 2;
    else if ((hr >= 63 && hr <= 70) || (hr >= 113 && hr <= 121)) sHR = 1;

    var sSBP = 0;
    if (sbp <= 93 || sbp >= 145) sSBP = 2;
    else if ((sbp >= 94 && sbp <= 100) || (sbp >= 136 && sbp <= 144)) sSBP = 1;

    var sDBP = 0;
    if (dbp <= 56 || dbp >= 97) sDBP = 2;
    else if ((dbp >= 57 && dbp <= 61) || (dbp >= 89 && dbp <= 96)) sDBP = 1;

    var total = sRR + sSpO2 + sTemp + sHR + sSBP + sDBP;
    var severeHTN = sbp >= 160 || dbp >= 110;
    var neuroAlert = avpu !== 'A';
    var onOxygen = o2 === 'oxygen';

    var riskLevel = 'low';
    var riskLabel = 'Nguy cơ thấp';
    var riskShort = 'Thấp';
    var monitorText = 'Theo dõi sinh hiệu theo phác đồ thường quy';
    var escalateText = 'Chăm sóc sản khoa thường quy';

    if (total >= 8 || neuroAlert || obsAlert) {
      riskLevel = 'high';
      riskLabel = 'Nguy cơ cao / Cấp cứu';
      riskShort = 'Cao / Cấp cứu';
      monitorText = 'Theo dõi dấu hiệu sinh tồn liên tục';
      escalateText = 'Báo động cấp cứu đa chuyên khoa (Sản – Gây mê – Hồi sức) ngay lập tức';
    } else if (total >= 5) {
      riskLevel = 'med';
      riskLabel = 'Nguy cơ trung bình–cao';
      riskShort = 'Trung bình–Cao';
      monitorText = 'Theo dõi sinh hiệu mỗi 15–30 phút';
      escalateText = 'Báo bác sĩ sản khoa cấp cao khám khẩn tại giường trong 15 phút (SBAR)';
    } else if (total >= 2 || onOxygen || severeHTN) {
      riskLevel = 'lowmed';
      riskLabel = 'Nguy cơ thấp–trung bình';
      riskShort = 'Thấp–Trung bình';
      monitorText = 'Đánh giá lại sinh hiệu trong 30 phút';
      escalateText = 'Báo nữ hộ sinh trưởng / bác sĩ sản trực đánh giá sớm tại giường (SBAR)';
    }

    var flags = [];
    if (onOxygen) flags.push('Đang thở Oxy bổ sung');
    if (neuroAlert) flags.push('Rối loạn tri giác (AVPU: ' + avpu + ')');
    if (obsAlert) flags.push('Có dấu hiệu báo động sản khoa');
    if (severeHTN) flags.push('Cảnh báo THA nặng / Tiền sản giật (≥160/110)');

    var action = monitorText + '. ' + escalateText + '.';
    if (flags.length) {
      action += ' [Lưu ý kích hoạt: ' + flags.join('; ') + ']';
    }

    return {
      total: total,
      subscores: {
        rr: sRR,
        spo2: sSpO2,
        temp: sTemp,
        hr: sHR,
        sbp: sSBP,
        dbp: sDBP
      },
      flags: flags,
      severeHTN: severeHTN,
      neuroAlert: neuroAlert,
      onOxygen: onOxygen,
      riskLevel: riskLevel,
      riskLabel: riskLabel,
      riskShort: riskShort,
      monitorText: monitorText,
      escalateText: escalateText,
      action: action
    };
  }

  return {
    calcNEWS2: calcNEWS2,
    calcMEWS2: calcMEWS2,
    calcSOFA1: calcSOFA1,
    calcSOFA2: calcSOFA2,
    calcROX: calcROX,
    analyzeABG: analyzeABG,
    calcSIRS: calcSIRS
  };
});
