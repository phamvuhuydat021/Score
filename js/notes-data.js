(function (root) {
  'use strict';

  /* Cấu trúc thống nhất cho tất cả thang điểm:
     1. Tiêu chuẩn (áp dụng / chẩn đoán / phân tầng)
     2. Nội dung bảng điểm / công thức chi tiết
     3. Lưu ý lâm sàng (cuối cùng)
  */
  root.MedNotesData = {
    news2: `
      <div class="ref-section-block">
        <h4 class="ref-section-title">1. Tiêu chuẩn áp dụng &amp; Phân tầng đáp ứng lâm sàng (RCP 2017)</h4>
        <div class="ref-grid">
          <div class="ref-callout">
            <h4>Tiêu chuẩn đối tượng</h4>
            <ul>
              <li>Áp dụng đánh giá sớm diễn biến nặng cấp tính cho người lớn <strong>≥ 16 tuổi</strong> tại khoa cấp cứu và nội trú.</li>
              <li><strong>Thang đo SpO₂ 1:</strong> Tiêu chuẩn mặc định cho đa số bệnh nhân (mục tiêu ≥ 96%).</li>
              <li><strong>Thang đo SpO₂ 2:</strong> Chỉ áp dụng khi bác sĩ xác nhận suy hô hấp tăng CO₂ mạn tính (vd: COPD nặng) có mục tiêu SpO₂ 88–92%.</li>
            </ul>
          </div>
          <div class="ref-callout">
            <h4>Tiêu chuẩn phân tầng xử trí</h4>
            <ul>
              <li><strong>0 điểm:</strong> Nguy cơ thấp — theo dõi tối thiểu mỗi 12 giờ.</li>
              <li><strong>1–4 điểm (không có 3đ đơn):</strong> Nguy cơ thấp — theo dõi mỗi 4–6 giờ.</li>
              <li><strong>3 điểm ở 1 thông số đơn lẻ:</strong> Nguy cơ thấp–trung bình (cảnh báo đỏ) — theo dõi mỗi 1 giờ, báo bác sĩ trực khám khẩn.</li>
              <li><strong>5–6 điểm:</strong> Nguy cơ trung bình — theo dõi mỗi 1 giờ, báo bác sĩ trực khám khẩn trong 30 phút.</li>
              <li><strong>≥ 7 điểm:</strong> Nguy cơ cao — theo dõi liên tục, kích hoạt đội cấp cứu / hồi sức ICU ngay.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">2. Nội dung bảng điểm NEWS2</h4>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr>
                <th>Thông số sinh lý</th>
                <th class="center">3</th>
                <th class="center">2</th>
                <th class="center">1</th>
                <th class="center">0</th>
                <th class="center">1</th>
                <th class="center">2</th>
                <th class="center">3</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Nhịp thở (/phút)</strong></td><td class="center">≤ 8</td><td class="center">—</td><td class="center">9–11</td><td class="center">12–20</td><td class="center">—</td><td class="center">21–24</td><td class="center">≥ 25</td></tr>
              <tr><td><strong>SpO₂ Thang 1 (%)</strong></td><td class="center">≤ 91</td><td class="center">92–93</td><td class="center">94–95</td><td class="center">≥ 96</td><td class="center">—</td><td class="center">—</td><td class="center">—</td></tr>
              <tr><td><strong>SpO₂ Thang 2 (%)</strong></td><td class="center">≤ 83</td><td class="center">84–85</td><td class="center">86–87</td><td class="center">88–92<br>(≥93 khí trời)</td><td class="center">93–94<br>(thở O₂)</td><td class="center">95–96<br>(thở O₂)</td><td class="center">≥ 97<br>(thở O₂)</td></tr>
              <tr><td><strong>Khí trời hay Oxy</strong></td><td class="center">—</td><td class="center">—</td><td class="center">—</td><td class="center">Khí trời</td><td class="center">—</td><td class="center">Thở Oxy</td><td class="center">—</td></tr>
              <tr><td><strong>HA tâm thu (mmHg)</strong></td><td class="center">≤ 90</td><td class="center">91–100</td><td class="center">101–110</td><td class="center">111–219</td><td class="center">—</td><td class="center">—</td><td class="center">≥ 220</td></tr>
              <tr><td><strong>Mạch (lần/phút)</strong></td><td class="center">≤ 40</td><td class="center">—</td><td class="center">41–50</td><td class="center">51–90</td><td class="center">91–110</td><td class="center">111–130</td><td class="center">≥ 131</td></tr>
              <tr><td><strong>Tri giác (ACVPU)</strong></td><td class="center">—</td><td class="center">—</td><td class="center">—</td><td class="center">A (Tỉnh)</td><td class="center">—</td><td class="center">—</td><td class="center">C, V, P, U</td></tr>
              <tr><td><strong>Nhiệt độ (°C)</strong></td><td class="center">≤ 35.0</td><td class="center">—</td><td class="center">35.1–36.0</td><td class="center">36.1–38.0</td><td class="center">38.1–39.0</td><td class="center">≥ 39.1</td><td class="center">—</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">3. Lưu ý lâm sàng</h4>
        <div class="ref-callout note-warn">
          <ul>
            <li><strong>Không dùng NEWS2</strong> cho trẻ em (&lt; 16 tuổi) và phụ nữ mang thai (thay đổi sinh lý thai kỳ làm sai lệch ngưỡng — hãy dùng tab <strong>MEWS2</strong>).</li>
            <li><strong>Chữ C (New Confusion):</strong> Lú lẫn mới khởi phát hoặc nặng lên tính ngay <strong>3 điểm</strong> (ngang V, P, U).</li>
            <li>Trên <strong>Thang đo SpO₂ 2</strong>, nếu bệnh nhân đang thở khí trời mà SpO₂ ≥ 93% vẫn tính <strong>0 điểm</strong>; chỉ cộng điểm (1–3đ) khi đang thở oxy bổ sung vì nguy cơ tăng CO₂ do thừa oxy.</li>
          </ul>
        </div>
      </div>
    `,

    mews2: `
      <div class="ref-section-block">
        <h4 class="ref-section-title">1. Tiêu chuẩn áp dụng &amp; Phân tầng xử trí MEWS2 (NHS National MEWS / BMJ Medicine 2024)</h4>
        <div class="ref-grid">
          <div class="ref-callout">
            <h4>Tiêu chuẩn đối tượng</h4>
            <ul>
              <li>Dùng cho <strong>phụ nữ mang thai</strong> (từ tuần 20) và <strong>sản phụ sau sinh đến 6 tuần</strong> (thay cho NEWS2).</li>
              <li>Tính điểm 6 thông số sinh tồn (mỗi thông số 0–2 điểm, tổng <strong>0–12 điểm</strong>) hiệu chỉnh theo sinh lý thai kỳ (nhịp tim nền cao hơn, huyết áp hạ sinh lý tam cá nguyệt 2).</li>
            </ul>
          </div>
          <div class="ref-callout">
            <h4>Tiêu chuẩn phân tầng báo động (Delphi)</h4>
            <ul>
              <li><strong>0–1 điểm (không có kích hoạt):</strong> Nguy cơ thấp — theo dõi thường quy.</li>
              <li><strong>2–4 điểm (hoặc thở Oxy / THA nặng):</strong> Nguy cơ thấp–trung bình — đo lại sau 30 phút, báo nữ hộ sinh trưởng / BS sản trực (SBAR).</li>
              <li><strong>5–7 điểm:</strong> Nguy cơ trung bình–cao — theo dõi mỗi 15–30 phút, báo BS sản cấp cao khám khẩn trong 15 phút.</li>
              <li><strong>≥ 8 điểm (hoặc AVPU ≠ A / báo động sản khoa):</strong> Nguy cơ cao — theo dõi liên tục, kích hoạt cấp cứu Sản – Gây mê – Hồi sức ngay.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">2. Nội dung bảng điểm MEWS2 (Phụ nữ mang thai)</h4>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr>
                <th>Thông số sinh lý</th>
                <th class="center">2đ (Thấp)</th>
                <th class="center">1đ (Thấp)</th>
                <th class="center">0đ (Bình thường)</th>
                <th class="center">1đ (Cao)</th>
                <th class="center">2đ (Cao)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Nhịp thở (/phút)</strong></td><td class="center">≤ 6</td><td class="center">7–8</td><td class="center">9–21</td><td class="center">22–24</td><td class="center">≥ 25</td></tr>
              <tr><td><strong>SpO₂ (%)</strong></td><td class="center">≤ 92</td><td class="center">93–94</td><td class="center">≥ 95</td><td class="center">—</td><td class="center">—</td></tr>
              <tr><td><strong>Nhiệt độ (°C)</strong></td><td class="center">≤ 34.8</td><td class="center">34.9–35.5</td><td class="center">35.6–37.2</td><td class="center">37.3–37.5</td><td class="center">≥ 37.6</td></tr>
              <tr><td><strong>Mạch (/phút)</strong></td><td class="center">≤ 62</td><td class="center">63–70</td><td class="center">71–112</td><td class="center">113–121</td><td class="center">≥ 122</td></tr>
              <tr><td><strong>HA tâm thu (mmHg)</strong></td><td class="center">≤ 93</td><td class="center">94–100</td><td class="center">101–135</td><td class="center">136–144</td><td class="center">≥ 145</td></tr>
              <tr><td><strong>HA tâm trương (mmHg)</strong></td><td class="center">≤ 56</td><td class="center">57–61</td><td class="center">62–88</td><td class="center">89–96</td><td class="center">≥ 97</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">3. Lưu ý lâm sàng sản khoa</h4>
        <div class="ref-callout note-warn">
          <ul>
            <li><strong>Sản phụ bù trừ rất tốt trước khi trụy mạch đột ngột:</strong> Đặc biệt trong băng huyết sau sinh hoặc nhiễm khuẩn huyết sản khoa, không chờ tụt huyết áp mới xử trí.</li>
            <li><strong>Cảnh báo tiền sản giật nặng:</strong> Nếu HATT ≥ 160 mmHg hoặc HATTr ≥ 110 mmHg (hoặc kèm đau đầu, nhìn mờ, đau thượng vị), cần đánh giá cấp cứu sản giật và hạ áp theo phác đồ ngay.</li>
            <li><strong>Yếu tố kích hoạt độc lập:</strong> Cần thở Oxy mới, thay đổi tri giác (V/P/U), ra huyết âm đạo nhiều, thiểu niệu (&lt; 30 mL/giờ) hoặc lo ngại lâm sàng của nhân viên/sản phụ phải báo động ngay bất kể tổng điểm số.</li>
          </ul>
        </div>
      </div>
    `,

    sofa: `
      <div class="ref-section-block">
        <h4 class="ref-section-title">1. Tiêu chuẩn đánh giá &amp; Chẩn đoán Sepsis (Sepsis-3 / Vincent 1996)</h4>
        <div class="ref-grid">
          <div class="ref-callout">
            <h4>Tiêu chuẩn Sepsis-3</h4>
            <ul>
              <li>Đánh giá 6 hệ cơ quan, mỗi hệ từ 0–4 điểm (tổng 0–24 điểm).</li>
              <li><strong>Tiêu chuẩn chẩn đoán Sepsis:</strong> Có ổ nhiễm khuẩn nghi ngờ hoặc xác định kèm <strong>SOFA tăng cấp tính ≥ 2 điểm</strong> so với mức nền.</li>
              <li>Nếu không có dữ liệu trước đó, mặc định SOFA nền = 0.</li>
            </ul>
          </div>
          <div class="ref-callout">
            <h4>Phân tầng tiên lượng tử vong ICU tham khảo</h4>
            <ul>
              <li><strong>0–6 điểm:</strong> &lt; 10%</li>
              <li><strong>7–9 điểm:</strong> ~ 15–20%</li>
              <li><strong>10–12 điểm:</strong> ~ 40–50%</li>
              <li><strong>13–14 điểm:</strong> ~ 50–60%</li>
              <li><strong>≥ 15 điểm:</strong> &gt; 80%</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">2. Nội dung bảng điểm SOFA (1996)</h4>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr><th>Hệ cơ quan</th><th class="center">0</th><th class="center">1</th><th class="center">2</th><th class="center">3</th><th class="center">4</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Hô hấp</strong> (PaO₂/FiO₂)</td><td>≥ 400</td><td>&lt; 400</td><td>&lt; 300</td><td>&lt; 200 + hỗ trợ HH</td><td>&lt; 100 + hỗ trợ HH</td></tr>
              <tr><td><strong>Đông máu</strong> (Tiểu cầu ×10³/µL)</td><td>≥ 150</td><td>&lt; 150</td><td>&lt; 100</td><td>&lt; 50</td><td>&lt; 20</td></tr>
              <tr><td><strong>Gan</strong> (Bilirubin mg/dL | µmol/L)</td><td>&lt; 1.2<br>(&lt; 20)</td><td>1.2–1.9<br>(20–32)</td><td>2.0–5.9<br>(33–101)</td><td>6.0–11.9<br>(102–204)</td><td>≥ 12.0<br>(&gt; 204)</td></tr>
              <tr><td><strong>Tim mạch</strong> (MAP / Vận mạch µg/kg/ph)</td><td>MAP ≥ 70</td><td>MAP &lt; 70</td><td>Dopa ≤ 5 hoặc Dobu (mọi liều)</td><td>Dopa &gt; 5–15 hoặc Nor/Epi ≤ 0.1</td><td>Dopa &gt; 15 hoặc Nor/Epi &gt; 0.1</td></tr>
              <tr><td><strong>Thần kinh</strong> (GCS)</td><td>15</td><td>13–14</td><td>10–12</td><td>6–9</td><td>&lt; 6</td></tr>
              <tr><td><strong>Thận</strong> (Cr mg/dL | µmol/L / UO)</td><td>&lt; 1.2<br>(&lt; 110)</td><td>1.2–1.9<br>(110–170)</td><td>2.0–3.4<br>(171–299)</td><td>3.5–4.9 (300–440)<br>hoặc &lt;500 mL/24h</td><td>≥ 5.0 (&gt; 440)<br>hoặc &lt;200 mL/24h</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">3. Lưu ý lâm sàng</h4>
        <div class="ref-callout note-warn">
          <ul>
            <li>Nên lấy giá trị xấu nhất trong 24 giờ cho mỗi hệ cơ quan; đánh giá lại hàng ngày để theo dõi diễn tiến suy tạng.</li>
            <li>Với bệnh nhân đang an thần/thở máy, đánh giá GCS theo trạng thái trước an thần gần nhất hoặc ước lượng hợp lý.</li>
            <li>Thuốc vận mạch phải duy trì tối thiểu ≥ 1 giờ để tính điểm Tim mạch (2–4 điểm).</li>
          </ul>
        </div>
      </div>
    `,

    sofa2: `
      <div class="ref-section-block">
        <h4 class="ref-section-title">1. Tiêu chuẩn &amp; Điểm mới của SOFA-2 (Ranzani et al., JAMA 2025)</h4>
        <div class="ref-grid">
          <div class="ref-callout">
            <h4>Tiêu chuẩn cập nhật hệ thống (0–24 điểm)</h4>
            <ul>
              <li>Chuẩn hóa lại trên 6 hệ cơ quan: <strong>Não (Brain), Hô hấp, Tim mạch, Gan, Thận, Cầm máu (Hemostasis)</strong>.</li>
              <li><strong>Hô hấp:</strong> Tích hợp <strong>HFNC, NIV (CPAP/BiPAP)</strong> vào hỗ trợ nâng cao và <strong>ECMO</strong> (= 4đ); bổ sung tỷ số <strong>SpO₂/FiO₂</strong> khi không có khí máu.</li>
              <li><strong>Tim mạch:</strong> Tính theo tổng liều <strong>Norepinephrine + Epinephrine</strong> (≤0.2 | &gt;0.2–0.4 | &gt;0.4 µg/kg/phút) và hỗ trợ tuần hoàn cơ học (MCS = 4đ).</li>
            </ul>
          </div>
          <div class="ref-callout">
            <h4>Tiêu chuẩn Não, Thận &amp; Cầm máu mới</h4>
            <ul>
              <li><strong>Não:</strong> GCS 15 nhưng đang dùng thuốc điều trị <strong>sảng (delirium)</strong> = <strong>1 điểm</strong>; rung giật cơ toàn thể = <strong>4 điểm</strong>.</li>
              <li><strong>Thận:</strong> Tích hợp KDIGO nước tiểu theo giờ và <strong>đang lọc máu (RRT) / đủ chỉ định RRT = 4 điểm</strong>.</li>
              <li><strong>Cầm máu:</strong> Điều chỉnh ngưỡng tiểu cầu nặng lên <strong>≤ 80</strong> (3đ) và <strong>≤ 50</strong> ×10³/µL (4đ).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">2. Nội dung bảng điểm SOFA-2 (JAMA 2025)</h4>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr><th>Hệ cơ quan (SOFA-2)</th><th class="center">0</th><th class="center">1</th><th class="center">2</th><th class="center">3</th><th class="center">4</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Não (Brain)</strong></td><td>GCS 15, không thuốc sảng</td><td>GCS 13–14 <em>hoặc</em> GCS 15 + thuốc điều trị sảng</td><td>GCS 9–12</td><td>GCS 6–8</td><td>GCS 3–5 <em>hoặc</em> rung giật cơ toàn thể</td></tr>
              <tr><td><strong>Hô hấp</strong><br>P/F (hoặc S/F)</td><td>P/F &gt; 300<br>(S/F &gt; 300)</td><td>P/F ≤ 300<br>(S/F ≤ 300)</td><td>P/F ≤ 225<br>(S/F ≤ 250)</td><td>P/F ≤ 150 (S/F ≤ 200) <strong>+ Hỗ trợ nâng cao</strong>*</td><td>P/F ≤ 75 (S/F ≤ 120) <strong>+ Hỗ trợ nâng cao</strong> <em>hoặc</em> ECMO</td></tr>
              <tr><td><strong>Tim mạch</strong><br>(NE+Epi µg/kg/ph)</td><td>MAP ≥ 70</td><td>MAP &lt; 70</td><td>NE+Epi ≤ 0.2 <em>hoặc</em> vận mạch/inotrope khác</td><td>NE+Epi &gt; 0.2–0.4 <em>hoặc</em> liều thấp + thuốc khác</td><td>NE+Epi &gt; 0.4 <em>hoặc</em> liều TB + thuốc khác <em>hoặc</em> MCS</td></tr>
              <tr><td><strong>Gan</strong> (Bilirubin)</td><td>≤ 1.2 mg/dL<br>(≤ 20.6 µmol/L)</td><td>&gt; 1.2–3.0<br>(&gt; 20.6–51.3)</td><td>&gt; 3.0–6.0<br>(&gt; 51.3–102.6)</td><td>&gt; 6.0–12.0<br>(&gt; 102.6–205)</td><td>&gt; 12.0<br>(&gt; 205)</td></tr>
              <tr><td><strong>Thận</strong> (Cr / UO / RRT)</td><td>≤ 1.2 mg/dL<br>(≤ 110 µmol/L)</td><td>&gt; 1.2–2.0 (&gt;110–170) <em>hoặc</em> UO &lt;0.5 (6–12h)</td><td>&gt; 2.0–3.5 (&gt;170–300) <em>hoặc</em> UO &lt;0.5 (≥12h)</td><td>&gt; 3.5 (&gt;300), UO &lt;0.3 (≥24h) <em>hoặc</em> vô niệu ≥12h</td><td>Đang RRT <em>hoặc</em> đủ tiêu chuẩn RRT</td></tr>
              <tr><td><strong>Cầm máu</strong> (TC ×10³/µL)</td><td>&gt; 150</td><td>≤ 150</td><td>≤ 100</td><td>≤ 80</td><td>≤ 50</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">3. Lưu ý lâm sàng</h4>
        <div class="ref-callout note-warn">
          <ul>
            <li><strong>Quy tắc SpO₂/FiO₂:</strong> Chỉ sử dụng tỷ số S/F thay thế khi không có khí máu động mạch và bắt buộc <strong>SpO₂ &lt; 97%</strong> (do đường cong phân ly oxy-hemoglobin bão hòa phẳng khi SpO₂ ≥ 97%).</li>
            <li><strong>Giới hạn trần Hô hấp:</strong> *Nếu không sử dụng hỗ trợ hô hấp nâng cao (HFNC, NIV, Thở máy xâm lấn), điểm Hô hấp tối đa là <strong>2 điểm</strong> (trừ trường hợp có chỉ định nhưng thiếu thiết bị hoặc có giới hạn điều trị).</li>
            <li><strong>An thần liên tục:</strong> Nếu an thần không do tổn thương thần kinh, lấy GCS ghi nhận gần nhất trước khi bắt đầu an thần.</li>
          </ul>
        </div>
      </div>
    `,

    rox: `
      <div class="ref-section-block">
        <h4 class="ref-section-title">1. Tiêu chuẩn đánh giá &amp; Dự báo chỉ số ROX (Roca et al., AJRCCM 2019)</h4>
        <div class="ref-grid">
          <div class="ref-callout">
            <h4>Tiêu chuẩn &amp; Công thức</h4>
            <ul>
              <li><strong>Công thức:</strong> <code>ROX = (SpO₂ / FiO₂) / Nhịp thở</code> (SpO₂ tính %, FiO₂ dạng thập phân vd 60% = 0.60).</li>
              <li><strong>Đối tượng áp dụng:</strong> Bệnh nhân suy hô hấp giảm oxy máu cấp đang thở oxy dòng cao qua mũi (<strong>HFNC</strong>).</li>
            </ul>
          </div>
          <div class="ref-callout">
            <h4>Tiêu chuẩn tiên lượng</h4>
            <ul>
              <li><strong>ROX ≥ 4.88</strong> (tại 2h, 6h hoặc 12h): Dự báo <strong>thành công HFNC</strong>, nguy cơ đặt nội khí quản thấp.</li>
              <li><strong>Dưới ngưỡng thất bại</strong> (2h &lt; 2.85; 6h &lt; 3.47; 12h &lt; 3.85): Dự báo <strong>thất bại HFNC</strong>, nguy cơ đặt NKQ cao.</li>
              <li><strong>Vùng trung gian:</strong> Cần đánh giá lại mỗi 1–2 giờ và theo dõi xu hướng ΔROX.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">2. Nội dung bảng ngưỡng ROX theo thời gian thở HFNC</h4>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr>
                <th>Thời điểm sau thở HFNC</th>
                <th class="center">Nguy cơ thất bại cao (Chuẩn bị NKQ)</th>
                <th class="center">Vùng theo dõi sát (Tính lại sau 1–2h)</th>
                <th class="center">Dự báo thành công (Nguy cơ NKQ thấp)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Tại mốc 2 giờ</strong></td>
                <td class="center">&lt; 2.85</td>
                <td class="center">2.85 – 4.87</td>
                <td class="center">≥ 4.88</td>
              </tr>
              <tr>
                <td><strong>Tại mốc 6 giờ</strong></td>
                <td class="center">&lt; 3.47</td>
                <td class="center">3.47 – 4.87</td>
                <td class="center">≥ 4.88</td>
              </tr>
              <tr>
                <td><strong>Tại mốc 12 giờ</strong></td>
                <td class="center">&lt; 3.85</td>
                <td class="center">3.85 – 4.87</td>
                <td class="center">≥ 4.88</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">3. Lưu ý lâm sàng</h4>
        <div class="ref-callout note-warn">
          <ul>
            <li><strong>Không trì hoãn đặt nội khí quản:</strong> Nếu ROX dưới ngưỡng thất bại hoặc giảm dần qua các lần đo kèm tăng công thở, cần chuẩn bị đặt NKQ sớm để tránh làm tăng tử vong.</li>
            <li><strong>Kiểm tra kỹ thuật trước khi kết luận:</strong> Đảm bảo gọng mũi vừa khít, hạn chế thở miệng, tối ưu lưu lượng 40–60 L/phút và nhiệt độ làm ẩm 34–37°C.</li>
            <li><strong>Nguyên tắc cai HFNC:</strong> Khi ROX ≥ 4.88 ổn định, giảm dần <strong>FiO₂</strong> xuống &lt; 40% trước, sau đó mới giảm dần <strong>Flow</strong> xuống 20–30 L/phút.</li>
          </ul>
        </div>
      </div>
    `,

    abg: `
      <div class="ref-section-block">
        <h4 class="ref-section-title">1. Tiêu chuẩn sinh lý &amp; Quy trình 6 bước đọc Khí máu động mạch</h4>
        <div class="ref-grid">
          <div class="ref-callout">
            <h4>Giá trị sinh lý chuẩn</h4>
            <ul>
              <li><strong>pH máu ĐM:</strong> 7.35 – 7.45 (Toan &lt; 7.35 · Kiềm &gt; 7.45)</li>
              <li><strong>PaCO₂:</strong> 35 – 45 mmHg · <strong>HCO₃⁻:</strong> 22 – 26 mmol/L</li>
              <li><strong>PaO₂:</strong> 80 – 100 mmHg · <strong>Lactate:</strong> &lt; 2.0 mmol/L</li>
              <li><strong>Anion Gap (không K⁺):</strong> 8 – 12 mEq/L</li>
            </ul>
          </div>
          <div class="ref-callout">
            <h4>Trình tự 6 bước phân tích</h4>
            <ul>
              <li><strong>B1:</strong> Kiểm tra tính nhất quán Henderson–Hasselbalch.</li>
              <li><strong>B2:</strong> Đánh giá pH (toan máu / kiềm máu / bình thường).</li>
              <li><strong>B3:</strong> Xác định rối loạn nguyên phát (hô hấp hay chuyển hóa).</li>
              <li><strong>B4:</strong> Tính đáp ứng bù trừ kỳ vọng để tìm rối loạn hỗn hợp.</li>
              <li><strong>B5:</strong> Tính Anion Gap hiệu chỉnh Albumin và tỷ số Delta-Delta.</li>
              <li><strong>B6:</strong> Đánh giá oxy hóa (P/F ratio, A-a Gradient theo tuổi).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">2. Nội dung bảng công thức bù trừ &amp; Phân tích nguyên nhân</h4>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr><th>Rối loạn nguyên phát</th><th>Công thức bù trừ kỳ vọng</th><th>Gợi ý nguyên nhân thường gặp</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Toan chuyển hóa</strong></td><td><strong>Winter:</strong> PaCO₂ = 1.5 × HCO₃⁻ + 8 (± 2)</td><td>Tăng AG (<strong>GOLDMARK</strong>) / Không tăng AG (<strong>HARDUP</strong>)</td></tr>
              <tr><td><strong>Kiềm chuyển hóa</strong></td><td>PaCO₂ = 0.7 × (HCO₃⁻ − 24) + 40 (± 2)</td><td>Nôn ói, hút dịch dạ dày, lợi tiểu, cường aldosterone</td></tr>
              <tr><td><strong>Toan hô hấp (Cấp / Mạn)</strong></td><td>Cấp: +1 HCO₃⁻ mỗi +10 PaCO₂<br>Mạn: +3.5 HCO₃⁻ mỗi +10 PaCO₂</td><td>Ức chế hô hấp, COPD đợt cấp, suy hô hấp tăng CO₂</td></tr>
              <tr><td><strong>Kiềm hô hấp (Cấp / Mạn)</strong></td><td>Cấp: −2 HCO₃⁻ mỗi −10 PaCO₂<br>Mạn: −4 HCO₃⁻ mỗi −10 PaCO₂</td><td>Tăng thông khí, đau, lo âu, nhiễm khuẩn huyết sớm, thuyên tắc phổi</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">3. Lưu ý lâm sàng</h4>
        <div class="ref-callout note-warn">
          <ul>
            <li><strong>Luôn hiệu chỉnh Anion Gap theo Albumin:</strong> <code>AG_corr = AG + 2.5 × (4.0 − Albumin g/dL)</code>. Bệnh nhân hồi sức thường giảm Albumin nên dễ bỏ sót toan chuyển hóa tăng AG nếu không hiệu chỉnh.</li>
            <li><strong>Kiểm tra Delta Ratio (ΔAG/ΔHCO₃⁻) khi AG &gt; 12:</strong> &lt; 0.4–0.8 gợi ý kèm toan không tăng AG (NAGMA); &gt; 2.0 gợi ý kèm kiềm chuyển hóa hoặc toan hô hấp mạn.</li>
            <li><strong>pH bình thường không loại trừ rối loạn:</strong> Khi PaCO₂ và HCO₃⁻ lệch ngược chiều mà pH vẫn 7.35–7.45, luôn nghĩ đến rối loạn hỗn hợp.</li>
          </ul>
        </div>
      </div>
    `,

    sirs: `
      <div class="ref-section-block">
        <h4 class="ref-section-title">1. Tiêu chuẩn chẩn đoán SIRS (ACCP / SCCM 1992)</h4>
        <div class="ref-callout">
          <ul>
            <li><strong>SIRS dương tính</strong> khi bệnh nhân thỏa mãn <strong>≥ 2 trên 4 tiêu chuẩn</strong> sau:</li>
            <li><strong>(1) Nhiệt độ:</strong> &gt; 38.0 °C hoặc &lt; 36.0 °C.</li>
            <li><strong>(2) Nhịp tim:</strong> &gt; 90 lần/phút.</li>
            <li><strong>(3) Hô hấp:</strong> Nhịp thở &gt; 20 lần/phút <em>hoặc</em> PaCO₂ &lt; 32 mmHg.</li>
            <li><strong>(4) Bạch cầu:</strong> &gt; 12.000/mm³ (12 G/L) <em>hoặc</em> &lt; 4.000/mm³ (4 G/L) <em>hoặc</em> &gt; 10% bạch cầu đũa non (bands).</li>
          </ul>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">2. Nội dung bảng đối chiếu tiêu chuẩn SIRS</h4>
        <div class="table-scroll">
          <table class="ref-table">
            <thead>
              <tr><th>Tiêu chuẩn</th><th class="center">Ngưỡng bất thường (1 điểm)</th><th class="center">Giới hạn bình thường (0 điểm)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Nhiệt độ cơ thể</strong></td><td class="center">&gt; 38.0 °C hoặc &lt; 36.0 °C</td><td class="center">36.0 – 38.0 °C</td></tr>
              <tr><td><strong>Nhịp tim (Mạch)</strong></td><td class="center">&gt; 90 lần/phút</td><td class="center">≤ 90 lần/phút</td></tr>
              <tr><td><strong>Hô hấp / PaCO₂</strong></td><td class="center">Nhịp thở &gt; 20 /phút hoặc PaCO₂ &lt; 32 mmHg</td><td class="center">Nhịp thở ≤ 20 và PaCO₂ ≥ 32</td></tr>
              <tr><td><strong>Bạch cầu (WBC)</strong></td><td class="center">&gt; 12.0 hoặc &lt; 4.0 G/L hoặc &gt; 10% bands</td><td class="center">4.0 – 12.0 G/L và bands ≤ 10%</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ref-section-block">
        <h4 class="ref-section-title">3. Lưu ý lâm sàng</h4>
        <div class="ref-callout note-warn">
          <ul>
            <li><strong>Nhạy nhưng không đặc hiệu cho nhiễm khuẩn:</strong> SIRS có thể dương tính trong nhiều bệnh cảnh không nhiễm khuẩn như viêm tụy cấp, chấn thương nặng, bỏng, đại phẫu, nhồi máu cơ tim, thuyên tắc phổi, cơn bão giáp.</li>
            <li><strong>Liên hệ Sepsis-3 (2016):</strong> Định nghĩa Sepsis hiện đại dựa trên <strong>SOFA / SOFA-2 tăng ≥ 2 điểm</strong> (rối loạn tạng), không còn dùng đơn thuần SIRS + nhiễm khuẩn. Tuy nhiên SIRS vẫn giúp sàng lọc sớm phản ứng viêm hệ thống.</li>
          </ul>
        </div>
      </div>
    `
  };
})(typeof self !== 'undefined' ? self : this);
