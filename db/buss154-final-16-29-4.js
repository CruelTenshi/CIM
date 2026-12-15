window.QUIZ_DATA = {
  "meta": {
    "title": "경영통계 16~29차시 기말 모의고사 4"
  },
  "questions": [
    {
      "id": 1,
      "topic": "Normal probabilities",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "Independent normal delivery times have mean 30 and standard deviation 10 minutes. For 25 deliveries, use the normal table to find the probability that the average is between 28 and 33 minutes.",
      "options": [
        "0.7745",
        "0.1587",
        "0.9332",
        "0.1972"
      ],
      "answer": 0,
      "explain": "평균의 표준오차는 \\(10/\\sqrt{25}=2\\)분이다. 경계는 \\((28-30)/2=-1\\)과 \\((33-30)/2=1.5\\)다. 누적확률의 차이는 \\(0.9332-0.1587=0.7745\\)이다.",
      "pages": []
    },
    {
      "id": 2,
      "topic": "Unknown variance",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "Sixteen independent observations from a normal population give a mean of 52 and a sample variance of 36. Use the t table. Which is the upper endpoint of the two-sided 98% interval for the mean?",
      "options": [
        "54.63",
        "75.42",
        "55.90",
        "55.49"
      ],
      "answer": 2,
      "explain": "표본표준편차는 \\(\\sqrt{36}=6\\)이다. 자유도 15, 한쪽 꼬리 0.01에서 \\(t^*=2.602\\)이므로 상한은 \\(52+2.602(6/4)=55.903\\)이다. 분산 36을 표준편차 자리에 넣지 않는다.",
      "pages": []
    },
    {
      "id": 3,
      "topic": "Interval assumptions",
      "kind": "Application · Concept check",
      "type": "multiple-choice",
      "stem": "A random sample of six repair bills contains one extreme bill and comes from a heavily right-skewed population. The population variance is unknown. What is the main concern with a standard t interval?",
      "options": [
        "A z interval fixes skewness when the sample is small.",
        "The small sample offers little protection against severe skewness.",
        "Random sampling forces the sample mean to be exactly normal.",
        "Estimating the variance makes every t interval invalid."
      ],
      "answer": 1,
      "explain": "소표본 t 구간이 정확하려면 모집단의 정규성이 중요하다. 심한 비대칭과 극단값이 있을 때 6건만으로 평균의 정규근사를 기대하기 어렵다. z로 바꾸어도 분포 문제는 남는다.",
      "pages": []
    },
    {
      "id": 4,
      "topic": "P-value meaning",
      "kind": "Exam practice · Concept check",
      "type": "multiple-choice",
      "stem": "A prespecified upper-tail test of a point null yields p = 0.032. Which interpretation is correct?",
      "options": [
        "Under the alternative, the chance of missing the effect is 3.2%.",
        "On repetition, the chance of getting exactly this statistic is 3.2%.",
        "After observing the data, the chance the null is true is 3.2%.",
        "Under the null, the chance of a statistic at least as high as observed is 3.2%."
      ],
      "answer": 3,
      "explain": "오른쪽 검정의 p값은 귀무가설 아래에서 \\(P(T\\ge t_{\\rm obs})\\)이다. 관측값보다 더 극단적인 경우까지 합한다. 귀무가설 자체의 확률이나 제2종 오류 확률이 아니다.",
      "pages": []
    },
    {
      "id": 5,
      "topic": "Power calculation",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "A machine is stopped when the mean of 16 independent normal fills falls below 98 g. The population standard deviation is 4 g. If the true mean is 97 g, use the normal table to find the power to detect this underfill.",
      "options": [
        "0.9772",
        "0.1587",
        "0.8413",
        "0.5987"
      ],
      "answer": 2,
      "explain": "실제로 평균이 97일 때 정지할 확률을 구한다. \\(SE=4/\\sqrt{16}=1\\)이고 \\(P(\\bar X<98)=\\Phi((98-97)/1)=0.8413\\)이다. 나머지 0.1587이 이 대립값에서의 제2종 오류 확률이다.",
      "pages": []
    },
    {
      "id": 6,
      "topic": "Test direction",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "An investigator planned a two-sided z test. After seeing z = −1.85, she reports a left-tail p-value. Use the normal table. Which correction respects the plan at 5%?",
      "options": [
        "Report 0.0322 and reject.",
        "Report 0.9678 and do not reject.",
        "Report 0.0644 and reject.",
        "Report 0.0644 and do not reject."
      ],
      "answer": 3,
      "explain": "정규표에서 \\(P(Z<-1.85)=0.0322\\)다. 미리 정한 양측 검정은 양쪽 극단을 포함하므로 \\(p=2(0.0322)=0.0644>0.05\\)다. 관측 후 유리한 방향을 고르면 계획한 오류율이 유지되지 않는다.",
      "pages": []
    },
    {
      "id": 7,
      "topic": "Pooled interval",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "Independent normal samples of sizes 10 and 12 have means 18 and 14. The pooled variance is 9. Assuming equal variances, use the t table. What is the 95% margin of error for the mean difference?",
      "options": [
        "2.52",
        "2.68",
        "1.32",
        "8.04"
      ],
      "answer": 1,
      "explain": "자유도는 \\(10+12-2=20\\)이고 양측 95%의 임계값은 2.086이다. \\(E=2.086\\sqrt{9(1/10+1/12)}\\approx2.68\\)이다. 2.52는 정규 임계값을 쓴 결과다.",
      "pages": []
    },
    {
      "id": 8,
      "topic": "Paired data",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "For five independent matched pairs, the differences (old minus new) in seconds are 1, 2, 3, 4 and 5. Assume normal differences. Which t statistic tests a zero mean difference?",
      "options": [
        "4.24",
        "3.00",
        "4.74",
        "1.90"
      ],
      "answer": 0,
      "explain": "평균은 3이고 편차제곱합은 \\(4+1+0+1+4=10\\)이다. \\(s_d^2=10/4=2.5\\)이므로 \\(t=3/\\sqrt{2.5/5}\\approx4.24\\)이다. 분산을 계산할 때 분모는 5가 아니라 4다.",
      "pages": []
    },
    {
      "id": 9,
      "topic": "Difference in proportions",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "A 95% interval for the difference in purchase rates (mobile minus desktop) is (−0.09, −0.02). Which sentence correctly reports the estimate and uncertainty?",
      "options": [
        "Desktop sales are estimated to be 5.5 percent higher relative to mobile sales.",
        "Desktop leads by an estimated 5.5 percentage points, with an interval of 2 to 9 points.",
        "Desktop leads by an estimated 3.5 percentage points, with an interval of 2 to 9 points.",
        "Mobile leads by an estimated 5.5 percentage points, with an interval of 2 to 9 points."
      ],
      "answer": 1,
      "explain": "차이의 중심은 \\((-0.09-0.02)/2=-0.055\\)다. 순서를 뒤집으면 구간도 \\((0.02,0.09)\\)로 바뀐다. 비율의 차이는 5.5%포인트이고 상대 증가율은 기준 비율을 알아야 구한다.",
      "pages": []
    },
    {
      "id": 10,
      "topic": "Process variability",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A normal process is checked for increased variance. With 19 independent readings, the report gives \\(\\chi^2=30.0\\). Use the chi-square table. Which right-tail probability range is supported?",
      "options": [
        "0.01 to 0.025",
        "0.10 to 0.20",
        "0.025 to 0.05",
        "0.05 to 0.10"
      ],
      "answer": 2,
      "explain": "자유도 \\(19-1=18\\)에서 상위 5%와 2.5%의 경계는 28.869와 31.526이다. 30이 그 사이이므로 \\(0.025<p<0.05\\)이다. 분산 증가만 살펴 한쪽 면적을 사용한다.",
      "pages": []
    },
    {
      "id": 11,
      "topic": "Variance assumptions",
      "kind": "Application · Concept check",
      "type": "multiple-choice",
      "stem": "A report compares two independent samples of size 12 each with an ordinary F test for equal variances. Both populations are heavily skewed. Which criticism is justified?",
      "options": [
        "The numerator and denominator must have different degrees of freedom.",
        "The test requires equal sample variances before it can be run.",
        "Independence prevents the two sample variances from being compared.",
        "The nominal F reference distribution relies on normal populations."
      ],
      "answer": 3,
      "explain": "정규모집단에서 독립적으로 뽑아야 분산비가 귀무가설 아래에서 정확한 F분포를 따른다. 표본 크기가 같아도 심한 비정규성이 사라지지 않는다. 표본분산이 같아야 한다는 조건도 없다.",
      "pages": []
    },
    {
      "id": 12,
      "topic": "Post hoc decisions",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "A significant one-way ANOVA has four independent groups of seven with means 10, 12, 16 and 19 for A through D. MSE = 7. Use the 5% q table. Which pairs are NOT significant under Tukey’s method?",
      "options": [
        "A–B and C–D",
        "A–B only",
        "A–B, B–C and C–D",
        "B–C and C–D"
      ],
      "answer": 0,
      "explain": "오차 자유도는 \\(28-4=24\\)다. 4집단 열에서 \\(q=3.901\\)이므로 기준은 \\(3.901\\sqrt{7/7}=3.901\\)이다. A–B는 2, C–D는 3으로 기준 미만이다. B–C는 4이며 나머지도 4 이상이다.",
      "pages": []
    },
    {
      "id": 13,
      "topic": "Blocking rationale",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "Why include buyers as blocks?",
      "box": "Eight buyers each rate four package designs once in randomized order. A study reports the following additive ANOVA.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&F\\\\\\text{Buyers}&7&42&1.5\\\\\\text{Designs}&3&72&6\\\\\\text{Error}&21&84&\\\\\\text{Total}&31&198&\\end{array}\\]",
      "options": [
        "To remove differences in baseline rating habits from error",
        "To turn each rating into an independent buyer",
        "To estimate each buyer-by-design interaction separately",
        "To force the four design means to be equal"
      ],
      "answer": 0,
      "explain": "같은 구매자가 네 디자인을 모두 평가한다. 후한 사람과 엄격한 사람의 차이를 블록으로 분리하면 개인별 기본 점수가 오차에 섞이는 것을 줄일 수 있다. 평균을 같게 만드는 조작은 아니다.",
      "pages": []
    },
    {
      "id": 14,
      "topic": "Testing blocks",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Use the 5% F table. Which decision concerns the blocking variable?",
      "box": "Eight buyers each rate four package designs once in randomized order. A study reports the following additive ANOVA.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&F\\\\\\text{Buyers}&7&42&1.5\\\\\\text{Designs}&3&72&6\\\\\\text{Error}&21&84&\\\\\\text{Total}&31&198&\\end{array}\\]",
      "options": [
        "Reject equal buyer effects using df (3, 21).",
        "Do not reject equal buyer effects using df (7, 31).",
        "Reject equal buyer effects using df (7, 21).",
        "Do not reject equal buyer effects using df (7, 21)."
      ],
      "answer": 3,
      "explain": "블록은 구매자다. 분자 자유도 7과 오차 자유도 21에서 상위 5% 값은 약 2.49다. \\(1.5<2.49\\)이므로 구매자 효과 차이를 입증하지 못한다. 총자유도 31은 분모에 쓰지 않는다.",
      "pages": []
    },
    {
      "id": 15,
      "topic": "Testing designs",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Use the F table at 5%. Which statement is warranted about the designs?",
      "box": "Eight buyers each rate four package designs once in randomized order. A study reports the following additive ANOVA.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&F\\\\\\text{Buyers}&7&42&1.5\\\\\\text{Designs}&3&72&6\\\\\\text{Error}&21&84&\\\\\\text{Total}&31&198&\\end{array}\\]",
      "options": [
        "The design test must be skipped if buyers are nonsignificant.",
        "At least two design means differ after adjusting for buyers.",
        "All six design pairs have significant differences.",
        "Every buyer ranks the designs in the same order."
      ],
      "answer": 1,
      "explain": "디자인 검정은 \\(F=(72/3)/(84/21)=6\\)이다. 자유도 (3, 21)의 경계 3.07을 넘는다. 전체 평균의 동일성은 기각하지만 어느 쌍이 다른지는 후속 비교가 필요하다.",
      "pages": []
    },
    {
      "id": 16,
      "topic": "Design limitations",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "An editor asks for a separate buyer-by-design interaction test with a pure error denominator. What prevents it here?",
      "box": "Eight buyers each rate four package designs once in randomized order. A study reports the following additive ANOVA.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&F\\\\\\text{Buyers}&7&42&1.5\\\\\\text{Designs}&3&72&6\\\\\\text{Error}&21&84&\\\\\\text{Total}&31&198&\\end{array}\\]",
      "options": [
        "The buyer sum of squares is smaller than the design sum of squares.",
        "The total degrees of freedom exceed the number of buyers.",
        "There is only one rating per buyer-design cell.",
        "The buyer and design factors have unequal numbers of levels."
      ],
      "answer": 2,
      "explain": "한 조합에 값이 하나뿐이다. 교호작용에 \\((8-1)(4-1)=21\\) 자유도를 쓰면 현재 잔차 자유도 21이 모두 소진된다. 순수오차를 따로 추정하려면 셀 안에 반복 관측이 필요하다.",
      "pages": []
    },
    {
      "id": 17,
      "topic": "Least squares",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Which pair gives the intercept and slope, respectively?",
      "box": "A café fits a line to 15 days of data. X is afternoon temperature in degrees Celsius and Y is the number of iced drinks sold. Below are centered sums, with \\(S_{xy}=\\sum(x_i-\\bar x)(y_i-\\bar y)\\).\n\\[\\begin{array}{rrrrr}\\bar x&\\bar y&S_{xx}&S_{xy}&S_{yy}\\\\20&80&100&300&1500\\end{array}\\]",
      "options": [
        "20 and 5",
        "80 and 3",
        "20 and 3",
        "3 and 20"
      ],
      "answer": 2,
      "explain": "기울기는 \\(b_1=S_{xy}/S_{xx}=300/100=3\\)이다. 회귀선은 평균점을 지나므로 \\(b_0=80-3(20)=20\\)이다. 반응변수 평균 80은 절편과 다르다.",
      "pages": []
    },
    {
      "id": 18,
      "topic": "Prediction",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "At 24 degrees, the café has stock for 90 drinks. How does the fitted demand compare with stock?",
      "box": "A café fits a line to 15 days of data. X is afternoon temperature in degrees Celsius and Y is the number of iced drinks sold. Below are centered sums, with \\(S_{xy}=\\sum(x_i-\\bar x)(y_i-\\bar y)\\).\n\\[\\begin{array}{rrrrr}\\bar x&\\bar y&S_{xx}&S_{xy}&S_{yy}\\\\20&80&100&300&1500\\end{array}\\]",
      "options": [
        "Stock exceeds demand by 10 drinks.",
        "Demand exceeds stock by 2 drinks.",
        "Demand exceeds stock by 10 drinks.",
        "Stock exceeds demand by 18 drinks."
      ],
      "answer": 1,
      "explain": "평균점에서 출발하면 \\(\\hat y=80+(300/100)(24-20)=92\\)다. 재고 90잔보다 2잔 많다. 원점을 지나도록 강제하면 기준 판매량을 잘못 계산한다.",
      "pages": []
    },
    {
      "id": 19,
      "topic": "Unexplained variation",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "What percentage of the observed variation in sales remains unexplained by the fitted line?",
      "box": "A café fits a line to 15 days of data. X is afternoon temperature in degrees Celsius and Y is the number of iced drinks sold. Below are centered sums, with \\(S_{xy}=\\sum(x_i-\\bar x)(y_i-\\bar y)\\).\n\\[\\begin{array}{rrrrr}\\bar x&\\bar y&S_{xx}&S_{xy}&S_{yy}\\\\20&80&100&300&1500\\end{array}\\]",
      "options": [
        "40%",
        "20%",
        "60%",
        "77.46%"
      ],
      "answer": 0,
      "explain": "직선이 설명한 제곱합은 \\(S_{xy}^2/S_{xx}=300^2/100=900\\)이다. 남은 제곱합은 \\(1500-900=600\\)이고 \\(600/1500=0.40\\)이다. 60%는 설명된 비율이다.",
      "pages": []
    },
    {
      "id": 20,
      "topic": "Prediction uncertainty",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "Under the standard normal-error model, compare a 95% prediction interval for one future day at 20 degrees with a 95% interval for mean sales there.",
      "box": "A café fits a line to 15 days of data. X is afternoon temperature in degrees Celsius and Y is the number of iced drinks sold. Below are centered sums, with \\(S_{xy}=\\sum(x_i-\\bar x)(y_i-\\bar y)\\).\n\\[\\begin{array}{rrrrr}\\bar x&\\bar y&S_{xx}&S_{xy}&S_{yy}\\\\20&80&100&300&1500\\end{array}\\]",
      "options": [
        "The mean interval is wider because it covers many future days.",
        "The prediction interval is narrower because only one day is involved.",
        "The intervals coincide because temperature equals its sample mean.",
        "The prediction interval is wider because it includes individual-day noise."
      ],
      "answer": 3,
      "explain": "평균 기온에서는 평균반응의 표준오차가 \\(s_e\\sqrt{1/15}\\)이다. 새 하루의 매출에는 그날의 무작위 오차도 더해져 \\(s_e\\sqrt{1+1/15}\\)가 된다. 같은 임계값을 곱해도 예측구간이 더 넓다.",
      "pages": []
    }
  ]
};
