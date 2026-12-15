window.QUIZ_DATA = {
  "meta": {
    "title": "경영통계 16~29차시 기말 모의고사 2"
  },
  "questions": [
    {
      "id": 1,
      "topic": "Interval components",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A two-sided 95% z interval for average freight cost is (112.16, 127.84) dollars. Which pair gives the point estimate and its standard error in dollars?",
      "options": [
        "120 and 15.68",
        "120 and 4",
        "120 and 7.84",
        "112.16 and 4"
      ],
      "answer": 1,
      "explain": "구간의 중심은 \\((112.16+127.84)/2=120\\)이다. 반폭 \\(E=127.84-120=7.84\\)를 정규표의 97.5백분위수 1.96으로 나누면 \\(SE=4\\)이다.",
      "pages": []
    },
    {
      "id": 2,
      "topic": "Sample size",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A survey must estimate a population proportion within 0.04 at 95% confidence. No planning estimate is available. Using the normal table and a large population, what minimum sample size guarantees the planned Wald margin?",
      "options": [
        "385",
        "2401",
        "600",
        "601"
      ],
      "answer": 3,
      "explain": "\\(p(1-p)\\)는 \\(p=0.5\\)에서 최대 0.25이다. 정규표에서 \\(z^*=1.96\\)이므로 \\(n\\ge1.96^2(0.25)/0.04^2=600.25\\)이다. 600명은 허용오차를 넘으므로 올림한다.",
      "pages": []
    },
    {
      "id": 3,
      "topic": "Precision",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "A team doubles the sample size and raises confidence from 95% to 99% for a mean with known standard deviation. Use the normal table. Approximately what is the new margin divided by the old one?",
      "options": [
        "1.86",
        "1.31",
        "0.93",
        "0.71"
      ],
      "answer": 2,
      "explain": "\\(E=z^*\\sigma/\\sqrt n\\)에서 신뢰수준을 높이면 임계값이 커지고 표본을 늘리면 표준오차가 줄어든다. 두 효과를 곱하면 \\((2.576/1.96)/\\sqrt2\\approx0.93\\)이다.",
      "pages": []
    },
    {
      "id": 4,
      "topic": "One proportion",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "Of 400 randomly selected orders, 176 are late. Test \\(H_0:p=0.40\\) against \\(p>0.40\\). Round z to two decimals and use the normal table. What is the approximate p-value?",
      "options": [
        "0.0516",
        "0.9484",
        "0.0465",
        "0.1032"
      ],
      "answer": 0,
      "explain": "표본비율은 \\(176/400=0.44\\)이다. 귀무가설의 비율로 표준화하면 \\(z=(0.44-0.40)/\\sqrt{0.40(0.60)/400}=1.63\\)이다. 오른쪽 확률은 \\(1-0.9484=0.0516\\)이다.",
      "pages": []
    },
    {
      "id": 5,
      "topic": "Testing errors",
      "kind": "Application · Concept check",
      "type": "multiple-choice",
      "stem": "A bank flags a transaction if it rejects the null that the transaction is legitimate. What is a Type II error?",
      "options": [
        "Letting a fraudulent transaction pass",
        "Flagging a fraudulent transaction",
        "Flagging a legitimate transaction",
        "Letting a legitimate transaction pass"
      ],
      "answer": 0,
      "explain": "제2종 오류는 귀무가설이 거짓인데도 기각하지 못하는 경우다. 실제 사기인데도 통과시키는 것이 이에 해당한다. 정상 거래를 차단하면 제1종 오류다.",
      "pages": []
    },
    {
      "id": 6,
      "topic": "Power",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "With a fixed sample size and a specified positive shift, a researcher lowers the upper-tail z test level from 0.05 to 0.01. What happens to the cutoff and power?",
      "options": [
        "The cutoff falls and power rises.",
        "The cutoff rises and power rises.",
        "The cutoff falls and power falls.",
        "The cutoff rises and power falls."
      ],
      "answer": 3,
      "explain": "오른쪽 기각역의 면적을 줄이면 경계가 1.645에서 약 2.326으로 이동한다. 같은 실제 평균 이동에서 경계를 넘을 확률인 검정력 \\(1-\\beta\\)는 작아지고 제2종 오류 확률은 커진다.",
      "pages": []
    },
    {
      "id": 7,
      "topic": "Independent means",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "Two independent normal processes have known standard deviations 6 and 8. Samples of 36 and 64 have means 31 and 28, respectively. Use the normal table. Which 95% interval estimates the first mean minus the second?",
      "options": [
        "(−0.92, 6.92)",
        "(0.23, 5.77)",
        "(1.04, 4.96)",
        "(−5.77, −0.23)"
      ],
      "answer": 1,
      "explain": "점추정값은 \\(31-28=3\\)이다. 독립이므로 \\(SE=\\sqrt{36/36+64/64}=\\sqrt2\\)이다. \\(3\\pm1.96\\sqrt2\\)를 계산하면 약 \\((0.23,5.77)\\)이다.",
      "pages": []
    },
    {
      "id": 8,
      "topic": "Unequal variances",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "Two independent normal samples have sizes 9 and 16, sample standard deviations 9 and 4, and means 23 and 16. Equal variances cannot be assumed. Which statistic tests equality of means using the first minus the second?",
      "options": [
        "\\(7/\\sqrt{97}\\)",
        "\\(7/\\sqrt{8}\\)",
        "\\(7/\\sqrt{10}\\)",
        "\\(7/\\sqrt{13}\\)"
      ],
      "answer": 2,
      "explain": "Welch 검정은 각 평균의 추정분산을 합친다. \\(SE=\\sqrt{9^2/9+4^2/16}=\\sqrt{10}\\)이므로 \\(t=(23-16)/\\sqrt{10}\\)이다. 표준편차 9와 4를 그대로 더하면 안 된다.",
      "pages": []
    },
    {
      "id": 9,
      "topic": "Matched pairs",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "Sixteen drivers each try both routes in random order. Independent normal time differences (A minus B) average −3 minutes with sample standard deviation 4. Use the t table. Which 90% interval applies, in minutes?",
      "options": [
        "(1.25, 4.75)",
        "(−4.65, −1.35)",
        "(−5.13, −0.87)",
        "(−4.75, −1.25)"
      ],
      "answer": 3,
      "explain": "차이의 표준오차는 \\(4/\\sqrt{16}=1\\)이다. 자유도 15, 오른쪽 0.05에서 \\(t^*=1.753\\)이다. 따라서 \\(-3\\pm1.753\\)이며 부호를 바꾸면 B에서 A를 뺀 구간이 된다.",
      "pages": []
    },
    {
      "id": 10,
      "topic": "Lower-tail output",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A variance reduction study on 17 independent normal observations reports \\(\\chi^2=7.50\\) under the old variance. Use the chi-square table for a lower-tail alternative. Which conclusion follows?",
      "options": [
        "Reject at 5% but not at 2.5%.",
        "Fail to reject even at 10%.",
        "Reject at 10% but not at 5%.",
        "Reject at both 5% and 2.5%."
      ],
      "answer": 0,
      "explain": "자유도 16에서 왼쪽 2.5%, 5% 경계는 오른쪽 0.975, 0.95 열의 6.908, 7.962다. \\(6.908<7.50<7.962\\)이므로 \\(0.025<p<0.05\\)다.",
      "pages": []
    },
    {
      "id": 11,
      "topic": "Two-sided variance test",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "An analyst tests equality of variances against any difference for independent normal samples of sizes 6 and 13. The ratio in that order is 3.50. Use the F table. Which upper cutoff and decision are appropriate at 5%?",
      "options": [
        "4.68, do not reject",
        "3.11, reject",
        "3.89, do not reject",
        "3.33, reject"
      ],
      "answer": 2,
      "explain": "양측 5% 검정의 위쪽에는 0.025를 둔다. 분자 자유도 5와 분모 자유도 12에서 상위 2.5% 임계값 3.89를 읽는다. 관측비 3.50은 1보다 크면서 위쪽 임계값보다 작아 기각하지 못한다.",
      "pages": []
    },
    {
      "id": 12,
      "topic": "Tukey–Kramer",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "A significant one-way ANOVA compares three outlets with sample sizes 6, 8 and 9. MSE is 12. Use the 5% q table. What is the critical absolute difference between the first two means?",
      "options": [
        "3.58",
        "4.73",
        "6.69",
        "4.13"
      ],
      "answer": 1,
      "explain": "오차 자유도는 \\(6+8+9-3=20\\)이고 집단은 3개이므로 \\(q=3.578\\)이다. 표본 수가 달라 \\(3.578\\sqrt{(12/2)(1/6+1/8)}=3.578\\sqrt{1.75}\\approx4.73\\)이다.",
      "pages": []
    },
    {
      "id": 13,
      "topic": "Factorial design",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "How many observations and interaction degrees of freedom are there?",
      "box": "A plant randomly assigns four independent jobs to each combination of two layouts and three shifts. The response is completion time.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&p\\\\\\text{Layout}&1&20&.172\\\\\\text{Shift}&2&100&.019\\\\\\text{Interaction}&?&120&.010\\\\\\text{Error}&18&180&\\end{array}\\]",
      "options": [
        "12 and 2",
        "24 and 6",
        "24 and 2",
        "24 and 5"
      ],
      "answer": 2,
      "explain": "셀은 \\(2\\cdot3=6\\)개이고 각각 4건이므로 총 24건이다. 교호작용 자유도는 \\((2-1)(3-1)=2\\)다. 5는 여섯 셀 사이의 전체 자유도다.",
      "pages": []
    },
    {
      "id": 14,
      "topic": "Interaction test",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Recover the F statistic for the interaction.",
      "box": "A plant randomly assigns four independent jobs to each combination of two layouts and three shifts. The response is completion time.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&p\\\\\\text{Layout}&1&20&.172\\\\\\text{Shift}&2&100&.019\\\\\\text{Interaction}&?&120&.010\\\\\\text{Error}&18&180&\\end{array}\\]",
      "options": [
        "0.67",
        "3.00",
        "12.00",
        "6.00"
      ],
      "answer": 3,
      "explain": "교호작용 평균제곱은 \\(120/[(2-1)(3-1)]=60\\)이다. 오차 평균제곱은 \\(180/18=10\\)이므로 \\(F=60/10=6\\)이다.",
      "pages": []
    },
    {
      "id": 15,
      "topic": "Reading results",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "At 5%, which row nulls are rejected using the reported p-values?",
      "box": "A plant randomly assigns four independent jobs to each combination of two layouts and three shifts. The response is completion time.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&p\\\\\\text{Layout}&1&20&.172\\\\\\text{Shift}&2&100&.019\\\\\\text{Interaction}&?&120&.010\\\\\\text{Error}&18&180&\\end{array}\\]",
      "options": [
        "All three nulls",
        "Shift and interaction only",
        "Interaction only",
        "Layout and shift only"
      ],
      "answer": 1,
      "explain": "근무조 0.019와 교호작용 0.010은 0.05보다 작고 배치 0.172는 크다. 배치 주효과가 유의하지 않아도 조마다 배치의 효과가 달라질 수 있다.",
      "pages": []
    },
    {
      "id": 16,
      "topic": "Conditional effects",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "A manager says layout never matters because its main effect misses 5%. Which follow-up is best supported?",
      "box": "A plant randomly assigns four independent jobs to each combination of two layouts and three shifts. The response is completion time.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&p\\\\\\text{Layout}&1&20&.172\\\\\\text{Shift}&2&100&.019\\\\\\text{Interaction}&?&120&.010\\\\\\text{Error}&18&180&\\end{array}\\]",
      "options": [
        "Compare layouts within shifts because the layout effect may vary by shift.",
        "Drop layout and attribute all variation to shift differences.",
        "Choose one layout for every shift using only its marginal mean.",
        "Pool shifts and ignore the interaction because layout is nonsignificant."
      ],
      "answer": 0,
      "explain": "교호작용의 \\(p=0.010<0.05\\)는 조에 따라 배치 효과가 달라진다는 근거다. 한 조의 이득과 다른 조의 손실이 평균에서 상쇄될 수 있어 조별 배치 차이를 따로 살펴야 한다.",
      "pages": []
    },
    {
      "id": 17,
      "topic": "Slope test",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "For a two-sided test of zero slope, what are the signed test statistic and residual degrees of freedom?",
      "box": "A study relates resale price Y (thousands of dollars) to age X (years) for 18 cars. Assume the usual simple regression conditions.\n\\[\\begin{array}{lrr}\\text{Term}&b&SE\\\\\\text{Intercept}&30&2.4\\\\\\text{Age}&-1.8&0.6\\end{array}\\]",
      "options": [
        "3.00 and 16",
        "−3.00 and 17",
        "−0.75 and 16",
        "−3.00 and 16"
      ],
      "answer": 3,
      "explain": "검정 대상은 연식의 계수다. \\(t=(-1.8-0)/0.6=-3\\)이다. 절편과 기울기 두 개를 추정하여 잔차 자유도는 \\(18-2=16\\)이다.",
      "pages": []
    },
    {
      "id": 18,
      "topic": "Slope interval",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Use the t table. Which 95% confidence interval estimates the population slope?",
      "box": "A study relates resale price Y (thousands of dollars) to age X (years) for 18 cars. Assume the usual simple regression conditions.\n\\[\\begin{array}{lrr}\\text{Term}&b&SE\\\\\\text{Intercept}&30&2.4\\\\\\text{Age}&-1.8&0.6\\end{array}\\]",
      "options": [
        "(−2.98, −0.62)",
        "(−2.40, −1.20)",
        "(−3.07, −0.53)",
        "(0.53, 3.07)"
      ],
      "answer": 2,
      "explain": "자유도 16의 양측 95% 임계값은 2.120이다. \\(-1.8\\pm2.120(0.6)=-1.8\\pm1.272\\)이다. 계수 표에 표준오차가 주어져 다시 표본 크기의 제곱근으로 나누지 않는다.",
      "pages": []
    },
    {
      "id": 19,
      "topic": "Residual",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "A five-year-old car sells for 19 thousand dollars. What is its residual in thousands of dollars, using actual minus fitted?",
      "box": "A study relates resale price Y (thousands of dollars) to age X (years) for 18 cars. Assume the usual simple regression conditions.\n\\[\\begin{array}{lrr}\\text{Term}&b&SE\\\\\\text{Intercept}&30&2.4\\\\\\text{Age}&-1.8&0.6\\end{array}\\]",
      "options": [
        "−2",
        "−11",
        "2",
        "21"
      ],
      "answer": 0,
      "explain": "예측값은 \\(30-1.8(5)=21\\)이다. 잔차는 \\(y-\\hat y=19-21=-2\\)다. 음수는 실제 가격이 예측보다 2천 달러 낮다는 뜻이다.",
      "pages": []
    },
    {
      "id": 20,
      "topic": "Unit conversion",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "If age is recorded in months instead of years and price is still in thousands of dollars, what are the new intercept and slope?",
      "box": "A study relates resale price Y (thousands of dollars) to age X (years) for 18 cars. Assume the usual simple regression conditions.\n\\[\\begin{array}{lrr}\\text{Term}&b&SE\\\\\\text{Intercept}&30&2.4\\\\\\text{Age}&-1.8&0.6\\end{array}\\]",
      "options": [
        "2.5 and −0.15",
        "30 and −0.15",
        "360 and −1.80",
        "30 and −21.60"
      ],
      "answer": 1,
      "explain": "개월 수를 \\(m\\)이라 하면 연수는 \\(m/12\\)다. \\(30-1.8(m/12)=30-0.15m\\)이므로 한 달의 효과는 12분의 1이고 나이 0의 절편은 그대로다.",
      "pages": []
    }
  ]
};
