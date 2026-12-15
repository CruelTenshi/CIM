window.QUIZ_DATA = {
  "meta": {
    "title": "경영통계 16~29차시 기말 모의고사 1"
  },
  "questions": [
    {
      "id": 1,
      "topic": "Sampling means",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A normal filling process has mean 500 mL and standard deviation 12 mL. For 36 independent fills, use the normal table to find the probability that the sample mean exceeds 503.4 mL.",
      "options": [
        "0.0892",
        "0.3885",
        "0.0446",
        "0.9554"
      ],
      "answer": 2,
      "explain": "평균의 표준오차는 \\(12/\\sqrt{36}=2\\)이다. \\(z=(503.4-500)/2=1.70\\)이므로 오른쪽 면적은 \\(1-0.9554=0.0446\\)이다. 12로 바로 나누면 한 병의 확률이 된다.",
      "pages": []
    },
    {
      "id": 2,
      "topic": "Margin of error",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A random sample of 25 daily costs from a normal population has mean 84 and standard deviation 10 dollars. Use the t table. What is the margin of error in a 95% interval for the mean, in dollars?",
      "options": [
        "4.13",
        "2.00",
        "3.92",
        "8.26"
      ],
      "answer": 0,
      "explain": "모표준편차를 모르므로 자유도 24, 오른쪽 꼬리 0.025에서 \\(t^*=2.064\\)를 찾는다. \\(E=2.064(10/\\sqrt{25})=4.128\\)이다. 8.26은 구간 전체 폭이다.",
      "pages": []
    },
    {
      "id": 3,
      "topic": "Coverage",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "An analyst reports a 95% confidence interval of 41 to 47 minutes for mean service time. Which statement would survive a statistical review?",
      "options": [
        "About 95% of individual service times fall between 41 and 47 minutes.",
        "About 95% of future sample means fall inside this particular interval.",
        "The fixed mean has a 95% chance of falling in this observed interval.",
        "About 95% of intervals built this way in repeated samples cover the true mean."
      ],
      "answer": 3,
      "explain": "표본을 바꿀 때 양 끝점이 달라진다. 같은 절차로 만든 구간 중 장기적으로 약 95%가 고정된 모평균을 포함한다. 이미 얻은 특정 구간이나 개별 고객의 시간에 95%를 붙일 수 없다.",
      "pages": []
    },
    {
      "id": 4,
      "topic": "Hypotheses",
      "kind": "Exam practice · Concept check",
      "type": "multiple-choice",
      "stem": "A supplier claims that mean battery life is at least 40 hours. An auditor wants evidence against the claim. Which alternative should the auditor use?",
      "options": [
        "\\(\\bar x<40\\)",
        "\\(\\mu<40\\)",
        "\\(\\mu>40\\)",
        "\\(\\mu\\ne40\\)"
      ],
      "answer": 1,
      "explain": "주장이 틀리려면 모평균이 40보다 작아야 한다. 따라서 \\(H_0:\\mu\\ge40\\), \\(H_A:\\mu<40\\)이다. 표본평균은 증거로 쓰며 가설의 대상은 모수다.",
      "pages": []
    },
    {
      "id": 5,
      "topic": "Significance",
      "kind": "Application · Concept check",
      "type": "multiple-choice",
      "stem": "An exact test of a point null is run at 5%. A manager calls this the chance that a reported rejection is wrong. What does 5% actually measure?",
      "options": [
        "The chance of nonrejection under a specified alternative",
        "The chance of rejection when the null is true",
        "The chance of rejection under a specified alternative",
        "The chance the null is true given rejection"
      ],
      "answer": 1,
      "explain": "유의수준은 귀무가설이 참이라는 조건에서 기각할 확률인 \\(P(\\text{reject}\\mid H_0)=0.05\\)이다. 기각한 뒤 귀무가설이 참일 확률과는 조건이 반대다. 대립가설에서 기각할 확률은 검정력이다.",
      "pages": []
    },
    {
      "id": 6,
      "topic": "Critical values",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "For a random sample of 19 normal observations with unknown population variance, test \\(H_0:\\mu=32\\) against \\(H_A:\\mu\\ne32\\) at 2%. Use the t table. Which rejection rule applies?",
      "options": [
        "Reject if \\(\\lvert t\\rvert>2.326\\)",
        "Reject if \\(t>2.552\\)",
        "Reject if \\(\\lvert t\\rvert>2.552\\)",
        "Reject if \\(\\lvert t\\rvert>2.101\\)"
      ],
      "answer": 2,
      "explain": "양측이므로 한쪽에 \\(0.02/2=0.01\\)씩 둔다. 자유도 \\(19-1=18\\)인 t표에서 2.552를 읽고 양쪽 극단을 모두 기각역으로 잡는다. 2.326은 정규분포 값이다.",
      "pages": []
    },
    {
      "id": 7,
      "topic": "Paired observations",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "Nine stores report weekly waste both before and after training. The differences (before minus after) have mean 4 kg and standard deviation 6 kg. Assume independent normal differences. What is the test statistic for no mean change and its df?",
      "options": [
        "2.00, 8",
        "0.67, 8",
        "−2.00, 8",
        "2.00, 16"
      ],
      "answer": 0,
      "explain": "매장별 차이 9개가 분석 단위다. \\(SE=6/\\sqrt9=2\\)이므로 \\(t=(4-0)/2=2\\), 자유도는 \\(9-1=8\\)이다. 전후를 독립인 18개로 세지 않는다.",
      "pages": []
    },
    {
      "id": 8,
      "topic": "Pooling",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "Two independent normal samples have sizes 10 and 14 and variances 4 and 16. If the populations share a variance, which estimate should replace a simple average of the sample variances?",
      "options": [
        "10.67",
        "10.00",
        "3.33",
        "11.09"
      ],
      "answer": 3,
      "explain": "각 분산에 자유도를 곱해 제곱합을 복원한다. \\(s_p^2=(9\\cdot4+13\\cdot16)/(9+13)=244/22=11.09\\)이다. 3.33은 제곱근을 취한 표준편차다.",
      "pages": []
    },
    {
      "id": 9,
      "topic": "Two proportions",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "In independent trials, 48 of 120 visitors on A and 42 of 180 on B buy. For a large-sample z test of equal conversion rates, which standard error belongs in the denominator?",
      "options": [
        "\\(\\sqrt{0.30(0.70)(1/120+1/180)}\\)",
        "\\(\\sqrt{0.40(0.60)/120+(42/180)(138/180)/180}\\)",
        "\\(\\sqrt{0.30(0.70)/300}\\)",
        "\\(\\sqrt{0.30(0.70)(1/120-1/180)}\\)"
      ],
      "answer": 0,
      "explain": "귀무가설에서 두 비율은 같다. 합동비율은 \\((48+42)/(120+180)=0.30\\)이다. 두 독립 비율의 차이에서는 분산을 더한다. 각 표본비율을 따로 쓰는 식은 일반적인 차이의 신뢰구간에 쓴다.",
      "pages": []
    },
    {
      "id": 10,
      "topic": "Variance output",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A quality report tests \\(H_0:\\sigma^2\\le 9\\) against an increase using 13 independent normal readings. It lists \\(\\chi^2=22.4\\). Use the chi-square table. Which range contains the p-value?",
      "options": [
        "0.01 to 0.025",
        "0.05 to 0.10",
        "0.025 to 0.05",
        "0.95 to 0.975"
      ],
      "answer": 2,
      "explain": "자유도는 12다. 오른쪽 꼬리 0.05와 0.025의 경계는 21.026과 23.337이다. \\(21.026<22.4<23.337\\)이므로 \\(0.025<p<0.05\\)이다. 증가 검정이므로 두 배 하지 않는다.",
      "pages": []
    },
    {
      "id": 11,
      "topic": "Variance ratio",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "An upper-tail comparison of two independent normal populations reports \\(F=s_A^2/s_B^2=4.20\\) with sample sizes 5 and 11. Use the F table. Which audit finding is correct at 5%?",
      "options": [
        "Use df (10, 4) and do not reject equal variances.",
        "Use df (4, 10) and reject equal variances.",
        "Use df (5, 11) and reject equal variances.",
        "Use df (4, 10) and do not reject equal variances."
      ],
      "answer": 1,
      "explain": "분자 A의 자유도는 4, 분모 B는 10이다. F표의 분자 4열과 분모 10행에서 상위 5% 값은 3.48이다. \\(4.20>3.48\\)이므로 A의 분산이 더 크다는 근거가 있다.",
      "pages": []
    },
    {
      "id": 12,
      "topic": "Multiple comparisons",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "Three independent groups of five observations have means 20, 24 and 29 for A, B and C. A significant one-way ANOVA gives MSE = 5. Use the 5% q table and Tukey’s method. Which pairs differ?",
      "options": [
        "A and C, and B and C only",
        "A and B only",
        "A and C only",
        "All three pairs"
      ],
      "answer": 3,
      "explain": "오차 자유도는 \\(15-3=12\\)이다. q표의 3집단 열에서 3.773을 읽으면 기준은 \\(3.773\\sqrt{5/5}=3.773\\)이다. 평균 차이 4, 9, 5가 모두 기준보다 크다.",
      "pages": []
    },
    {
      "id": 13,
      "topic": "Experimental design",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Which analysis does this layout represent?",
      "box": "Each of six depots tests all three packing methods once in random order. The response is packing time. Assume additive effects.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&F\\\\\\text{Depots}&5&100&5\\\\\\text{Methods}&2&24&?\\\\\\text{Error}&10&40&\\\\\\text{Total}&17&164&\\end{array}\\]",
      "options": [
        "Two-factor ANOVA with replicated cells",
        "Three independent paired t tests with a common control",
        "One-way ANOVA on independent groups of depots",
        "Randomized complete blocks with depots as blocks"
      ],
      "answer": 3,
      "explain": "각 물류센터가 세 방법을 모두 한 번씩 시험했다. 센터별 기본 속도를 분리하고 같은 센터 안에서 방법을 비교하는 완전블록설계다. 조합마다 관측이 하나여서 반복이 있는 설계와 다르다.",
      "pages": []
    },
    {
      "id": 14,
      "topic": "ANOVA reconstruction",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "What F statistic belongs in the methods row?",
      "box": "Each of six depots tests all three packing methods once in random order. The response is packing time. Assume additive effects.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&F\\\\\\text{Depots}&5&100&5\\\\\\text{Methods}&2&24&?\\\\\\text{Error}&10&40&\\\\\\text{Total}&17&164&\\end{array}\\]",
      "options": [
        "6.00",
        "0.60",
        "3.00",
        "12.00"
      ],
      "answer": 2,
      "explain": "방법 평균제곱은 \\(24/2=12\\)이고 오차 평균제곱은 \\(40/10=4\\)다. \\(F=12/4=3\\)이다. 제곱합끼리 직접 나눈 0.60은 자유도를 반영하지 않는다.",
      "pages": []
    },
    {
      "id": 15,
      "topic": "Block test",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "Use the F table at 5%. What does the depot row establish?",
      "box": "Each of six depots tests all three packing methods once in random order. The response is packing time. Assume additive effects.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&F\\\\\\text{Depots}&5&100&5\\\\\\text{Methods}&2&24&?\\\\\\text{Error}&10&40&\\\\\\text{Total}&17&164&\\end{array}\\]",
      "options": [
        "Mean times vary across depots after accounting for methods.",
        "All three methods have different mean times.",
        "There is a significant depot-by-method interaction.",
        "The depot effect falls below the rejection threshold."
      ],
      "answer": 0,
      "explain": "분자 자유도 5, 분모 자유도 10에서 상위 5% 값은 3.33이다. \\(5>3.33\\)이므로 센터의 평균이 모두 같다는 가설을 기각한다. 이 행으로 방법 간 차이를 판단하지 않는다.",
      "pages": []
    },
    {
      "id": 16,
      "topic": "Main effect",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "A director wants to standardize the fastest observed method. Use the F table. At 5%, what does the main test support?",
      "box": "Each of six depots tests all three packing methods once in random order. The response is packing time. Assume additive effects.\n\\[\\begin{array}{lrrr}\\text{Source}&df&SS&F\\\\\\text{Depots}&5&100&5\\\\\\text{Methods}&2&24&?\\\\\\text{Error}&10&40&\\\\\\text{Total}&17&164&\\end{array}\\]",
      "options": [
        "Evidence that the three population means are identical",
        "Insufficient evidence of a difference among method means",
        "Evidence that each method beats at least one competitor",
        "Evidence that the fastest method wins in every depot"
      ],
      "answer": 1,
      "explain": "방법 검정은 \\(F=(24/2)/(40/10)=3\\)이다. 자유도 (2, 10)의 5% 경계 4.10보다 작아 기각하지 못한다. 표본에서 가장 빠른 방법이 있어도 모집단의 우위나 동등성이 입증되지는 않는다.",
      "pages": []
    },
    {
      "id": 17,
      "topic": "Fitted line",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Which equation predicts weekly sales in the stated units?",
      "box": "A retailer regresses weekly sales Y (thousands of dollars) on advertising X (hundreds of dollars). Observed X ranges from 2 to 12.\n\\[\\begin{array}{lr}\\text{Intercept}&18\\\\\\text{X coefficient}&2.5\\\\R^2&0.64\\\\n&20\\end{array}\\]",
      "options": [
        "\\(\\hat y=18+2.5x\\)",
        "\\(\\hat y=18+0.64x\\)",
        "\\(\\hat y=2.5x\\)",
        "\\(\\hat y=2.5+18x\\)"
      ],
      "answer": 0,
      "explain": "상수항 18은 \\(x=0\\)에서 직선의 높이다. X 계수 2.5가 기울기이므로 \\(\\hat y=18+2.5x\\)다. 결정계수 0.64는 기울기가 아니다.",
      "pages": []
    },
    {
      "id": 18,
      "topic": "Slope units",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "Ad spending rises from 400 to 700 dollars. What change in fitted sales does the model predict?",
      "box": "A retailer regresses weekly sales Y (thousands of dollars) on advertising X (hundreds of dollars). Observed X ranges from 2 to 12.\n\\[\\begin{array}{lr}\\text{Intercept}&18\\\\\\text{X coefficient}&2.5\\\\R^2&0.64\\\\n&20\\end{array}\\]",
      "options": [
        "25,500 dollars",
        "7,500 dollars",
        "2,500 dollars",
        "750 dollars"
      ],
      "answer": 1,
      "explain": "광고비 차액 300달러를 100달러 단위로 바꾸면 \\(\\Delta x=3\\)이다. \\(\\Delta\\hat y=2.5(3)=7.5\\)천 달러다. 변화량을 구할 때 절편은 상쇄된다.",
      "pages": []
    },
    {
      "id": 19,
      "topic": "Goodness of fit",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "What does 0.64 mean in this output?",
      "box": "A retailer regresses weekly sales Y (thousands of dollars) on advertising X (hundreds of dollars). Observed X ranges from 2 to 12.\n\\[\\begin{array}{lr}\\text{Intercept}&18\\\\\\text{X coefficient}&2.5\\\\R^2&0.64\\\\n&20\\end{array}\\]",
      "options": [
        "The correlation between the two variables is 0.64.",
        "The line predicts 64% of weekly sales exactly.",
        "Each extra advertising unit raises expected sales by 64%.",
        "The line explains 64% of the sample variation in weekly sales."
      ],
      "answer": 3,
      "explain": "결정계수는 전체 제곱합 중 직선이 설명한 비율 \\(SSR/SST=0.64\\)다. 예측이 맞은 주의 비율과 다르다. 단순회귀에서 양의 기울기이므로 상관계수는 \\(\\sqrt{0.64}=0.8\\)이다.",
      "pages": []
    },
    {
      "id": 20,
      "topic": "Extrapolation",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "The owner treats the intercept as reliable evidence of sales with no ads. Which assessment is best?",
      "box": "A retailer regresses weekly sales Y (thousands of dollars) on advertising X (hundreds of dollars). Observed X ranges from 2 to 12.\n\\[\\begin{array}{lr}\\text{Intercept}&18\\\\\\text{X coefficient}&2.5\\\\R^2&0.64\\\\n&20\\end{array}\\]",
      "options": [
        "The fitted value is 2.5 thousand dollars because the slope applies at zero.",
        "The fitted value is 18 thousand dollars and is an observed no-ad average.",
        "The fitted value is 18 thousand dollars, but zero is outside the observed range.",
        "The fitted value is zero because sales must vanish without ads."
      ],
      "answer": 2,
      "explain": "\\(x=0\\)을 넣으면 18이지만 관측 범위는 2부터 12다. 광고가 없는 상황까지 같은 관계가 이어지는지 확인할 수 없어 이 절편은 외삽에 해당한다.",
      "pages": []
    }
  ]
};
