window.QUIZ_DATA = {
  "meta": {
    "title": "경영통계 16~29차시 기말 모의고사 3"
  },
  "questions": [
    {
      "id": 1,
      "topic": "Sampling error",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "The population mean invoice is 72 dollars with standard deviation 18. A random sample of 81 independent invoices averages 69. Which pair gives the signed sampling error (estimate minus parameter) and the standard error, in dollars?",
      "options": [
        "−3 and 18",
        "2 and 3",
        "3 and 2",
        "−3 and 2"
      ],
      "answer": 3,
      "explain": "실제로 관측한 오차는 \\(69-72=-3\\)이다. 반복 표집에서 평균이 흔들리는 정도는 \\(18/\\sqrt{81}=2\\)다. 표준오차는 한 표본의 오차에 절댓값을 씌운 수가 아니다.",
      "pages": []
    },
    {
      "id": 2,
      "topic": "Proportion interval",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "In a random sample of 200 customers, 50 renew. Use the normal table to construct a 90% Wald interval for the renewal proportion. Which is closest?",
      "options": [
        "(0.192, 0.308)",
        "(0.200, 0.300)",
        "(0.190, 0.310)",
        "(0.225, 0.275)"
      ],
      "answer": 1,
      "explain": "\\(50/200=0.25\\)이고 성공 50건, 실패 150건으로 정규근사가 가능하다. \\(0.25\\pm1.645\\sqrt{0.25(0.75)/200}=0.25\\pm0.0504\\)이다. 1.96을 쓰면 95% 구간이다.",
      "pages": []
    },
    {
      "id": 3,
      "topic": "Planning for a mean",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "A pilot study suggests a population standard deviation of 15 days. A planner wants a 95% z interval no more than 6 days wide. Use the normal table. How many independent cases should be budgeted for at minimum?",
      "options": [
        "97",
        "25",
        "96",
        "385"
      ],
      "answer": 0,
      "explain": "전체 폭 6일의 절반인 3일이 목표 오차한계다. \\(n\\ge(1.96\\cdot15/3)^2=96.04\\)이므로 97건이다. 6일을 그대로 넣으면 25건으로 과소계산한다.",
      "pages": []
    },
    {
      "id": 4,
      "topic": "Two-sided evidence",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A normal process has known standard deviation 8. A random sample of 64 items has mean 51.87. Test a mean of 50 against any change. Use the normal table. Which p-value is closest?",
      "options": [
        "0.9386",
        "0.0307",
        "0.0614",
        "0.9693"
      ],
      "answer": 2,
      "explain": "\\(SE=8/\\sqrt{64}=1\\)이므로 \\(z=1.87\\)이다. 정규표의 누적면적은 0.9693이다. 양방향 변화를 보므로 \\(p=2(1-0.9693)=0.0614\\)이다.",
      "pages": []
    },
    {
      "id": 5,
      "topic": "Interval and test",
      "kind": "Application · Concept check",
      "type": "multiple-choice",
      "stem": "A study reports a two-sided 95% t interval of (−0.3, 4.1) for a mean improvement. Using the same model, what follows about a two-sided 5% test of zero improvement?",
      "options": [
        "It establishes equivalence because zero is included.",
        "It fails to reject because zero lies in the interval.",
        "It rejects because most of the interval is positive.",
        "It rejects because the midpoint is positive."
      ],
      "answer": 1,
      "explain": "같은 표준오차와 임계값을 사용한 양측 검정에서 구간 안의 값은 기각되지 않는다. 0도 포함되므로 기각하지 못한다. 효과가 없거나 동등함이 입증된 것은 아니다.",
      "pages": []
    },
    {
      "id": 6,
      "topic": "Decision boundary",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "A normal sample of 16 has mean 46 and sample standard deviation 8. For \\(H_A:\\mu<50\\), use the t table at 5%. Which signed statistic and decision are correct?",
      "options": [
        "2.00, reject",
        "−0.50, reject",
        "−2.00, reject",
        "−2.00, do not reject"
      ],
      "answer": 2,
      "explain": "\\(t=(46-50)/(8/\\sqrt{16})=-2\\)이다. 자유도 15에서 왼쪽 5% 경계는 \\(-1.753\\)이다. \\(-2<-1.753\\)이므로 기각한다. 양측 5% 경계를 쓰면 결론이 바뀐다.",
      "pages": []
    },
    {
      "id": 7,
      "topic": "Nonzero difference",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "Independent normal populations have known standard deviations 5 and 6. Samples of 25 and 36 yield means 39 and 34. A contract requires a mean difference above 3. Which z statistic tests this at the boundary, first minus second?",
      "options": [
        "2.00",
        "−1.41",
        "3.54",
        "1.41"
      ],
      "answer": 3,
      "explain": "관측 차이는 \\(39-34=5\\)이지만 검정 기준은 3이다. \\(SE=\\sqrt{25/25+36/36}=\\sqrt2\\)이고 \\(z=(5-3)/\\sqrt2=1.41\\)이다. 기준을 0으로 놓으면 3.54가 된다.",
      "pages": []
    },
    {
      "id": 8,
      "topic": "Two rates",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "In independent samples, 60 of 100 app users and 80 of 200 web users subscribe. Which is the estimated standard error for a usual unpooled confidence interval for the difference?",
      "options": [
        "0.0600",
        "0.0288",
        "0.0611",
        "0.0036"
      ],
      "answer": 0,
      "explain": "두 표본비율은 0.60과 0.40이다. 각각의 추정분산을 더하면 \\(0.6(0.4)/100+0.4(0.6)/200=0.0036\\)이다. 표준오차는 이 값의 제곱근인 0.0600이다. 구간 추정에서 두 비율이 같다고 두지 않는다.",
      "pages": []
    },
    {
      "id": 9,
      "topic": "Dependence",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "A lab measures the same 20 items twice. Both readings have variance 25 and their within-item correlation is 0.8. Items are independent. What is the standard error of the mean change?",
      "options": [
        "1.581",
        "1.118",
        "0.500",
        "0.707"
      ],
      "answer": 3,
      "explain": "한 쌍의 공분산은 \\(0.8(5)(5)=20\\)이다. 차이의 분산은 \\(25+25-2(20)=10\\)이다. 독립인 20쌍의 평균은 \\(SE=\\sqrt{10/20}=0.707\\)이다. 양의 상관을 무시하면 1.581로 과대평가한다.",
      "pages": []
    },
    {
      "id": 10,
      "topic": "Variance review",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "For 21 independent normal readings a report gives \\(\\chi^2=33.0\\) for a two-sided test of the target variance. Use the chi-square table. How should the result be summarized?",
      "options": [
        "Significant at 10% but not at 5%",
        "Significant at 20% but not at 10%",
        "Significant at both 5% and 10%",
        "Not significant even at 20%"
      ],
      "answer": 0,
      "explain": "자유도 20에서 오른쪽 5% 경계는 31.410, 2.5% 경계는 34.170이다. 33은 그 사이에 있다. 작은 쪽 꼬리 면적을 두 배로 하면 \\(0.05<p<0.10\\)이다.",
      "pages": []
    },
    {
      "id": 11,
      "topic": "Ordering variances",
      "kind": "Exam practice · Calculation",
      "type": "multiple-choice",
      "stem": "Two independent normal samples have sizes 11 for A and 7 for B. A report gives \\(s_A^2/s_B^2=0.25\\). Test whether B is more variable using the upper 5% F table. Which comparison is correct?",
      "options": [
        "0.25 exceeds the cutoff for df (10, 6).",
        "4.00 is compared with df (10, 6).",
        "4.00 exceeds the cutoff for df (6, 10).",
        "4.00 is below the cutoff for df (6, 10)."
      ],
      "answer": 2,
      "explain": "검정 방향에 맞춰 B를 분자에 두면 \\(F=1/0.25=4\\)이다. 분자 자유도 6, 분모 자유도 10일 때 상위 5% 값은 3.22이다. 따라서 B의 분산이 더 크다는 근거가 있다.",
      "pages": []
    },
    {
      "id": 12,
      "topic": "Familywise inference",
      "kind": "Application · Calculation",
      "type": "multiple-choice",
      "stem": "Four independent groups each have five observations. ANOVA is significant with MSE = 20. Two means differ by 8.00. Use the 5% q table. What does Tukey’s test say about this pair?",
      "options": [
        "Not significant, cutoff 11.44",
        "Not significant, cutoff 8.09",
        "Significant, cutoff 4.05",
        "Significant, cutoff 7.30"
      ],
      "answer": 1,
      "explain": "오차 자유도는 \\(4(5-1)=16\\)이다. 4집단 열의 \\(q=4.046\\)을 사용하면 \\(4.046\\sqrt{20/5}=8.092\\)이다. 차이 8.00은 이보다 작다. 전체 검정이 유의해도 특정 쌍이 반드시 유의하지는 않다.",
      "pages": []
    },
    {
      "id": 13,
      "topic": "Omnibus null",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Which alternative is tested by the branches row?",
      "box": "Four independent random samples of six receipts each are drawn from four branches. The response is spending per receipt. Assume normal errors with a common variance.\n\\[\\begin{array}{lrr}\\text{Source}&df&SS\\\\\\text{Branches}&3&144\\\\\\text{Within}&?&160\\\\\\text{Total}&23&304\\end{array}\\]",
      "options": [
        "At least one population variance differs.",
        "At least one population mean differs from another.",
        "All four sample means coincide.",
        "Every pair of population means differs."
      ],
      "answer": 1,
      "explain": "귀무가설은 \\(\\mu_1=\\mu_2=\\mu_3=\\mu_4\\)이다. 이를 부정하려면 한 쌍이라도 다르면 된다. 모든 쌍이 달라야 한다는 주장은 더 강한 조건이다.",
      "pages": []
    },
    {
      "id": 14,
      "topic": "Error variance",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "What pooled estimate of the common within-branch variance does the table imply?",
      "box": "Four independent random samples of six receipts each are drawn from four branches. The response is spending per receipt. Assume normal errors with a common variance.\n\\[\\begin{array}{lrr}\\text{Source}&df&SS\\\\\\text{Branches}&3&144\\\\\\text{Within}&?&160\\\\\\text{Total}&23&304\\end{array}\\]",
      "options": [
        "8.00",
        "40.00",
        "6.96",
        "48.00"
      ],
      "answer": 0,
      "explain": "24개 자료에서 집단평균 4개를 추정해 오차 자유도가 \\(24-4=20\\)이다. \\(MSE=160/20=8\\)이다. 23은 전체 평균 하나만 추정했을 때의 총자유도다.",
      "pages": []
    },
    {
      "id": 15,
      "topic": "F evidence",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "Use the F table. At which of the 5% and 1% levels would the omnibus test reject?",
      "box": "Four independent random samples of six receipts each are drawn from four branches. The response is spending per receipt. Assume normal errors with a common variance.\n\\[\\begin{array}{lrr}\\text{Source}&df&SS\\\\\\text{Branches}&3&144\\\\\\text{Within}&?&160\\\\\\text{Total}&23&304\\end{array}\\]",
      "options": [
        "5% only",
        "Neither level",
        "Both levels",
        "1% only"
      ],
      "answer": 2,
      "explain": "\\(F=(144/3)/(160/20)=6\\)이다. 자유도 (3, 20)에서 5% 값은 3.10, 1% 값은 4.94이다. 6이 두 값 모두를 넘으므로 두 수준에서 기각한다.",
      "pages": []
    },
    {
      "id": 16,
      "topic": "Sensitivity",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "Suppose dispersion within each branch doubles in variance while branch means and sample sizes stay fixed. Use the F table. What happens at 5%?",
      "box": "Four independent random samples of six receipts each are drawn from four branches. The response is spending per receipt. Assume normal errors with a common variance.\n\\[\\begin{array}{lrr}\\text{Source}&df&SS\\\\\\text{Branches}&3&144\\\\\\text{Within}&?&160\\\\\\text{Total}&23&304\\end{array}\\]",
      "options": [
        "F becomes 12 and the test rejects.",
        "F becomes 3 and the test rejects.",
        "F remains 6 and the test rejects.",
        "F becomes 3 and the test fails to reject."
      ],
      "answer": 3,
      "explain": "집단평균과 크기가 같아 집단 간 평균제곱은 \\(144/3=48\\)로 유지된다. 오차 평균제곱은 \\(2(160/20)=16\\)으로 커진다. \\(F=48/16=3\\)은 자유도 (3, 20)의 경계 3.10에 못 미친다.",
      "pages": []
    },
    {
      "id": 17,
      "topic": "Correlation",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "What is the sample correlation?",
      "box": "A simple least-squares regression with an intercept relates commute satisfaction Y to commuting time X. The fitted slope is negative. Assume the usual regression conditions.\n\\[\\begin{array}{lrr}\\text{Source}&df&SS\\\\\\text{Regression}&1&90\\\\\\text{Residual}&10&160\\\\\\text{Total}&11&250\\end{array}\\]",
      "options": [
        "−0.36",
        "0.36",
        "0.60",
        "−0.60"
      ],
      "answer": 3,
      "explain": "\\(R^2=90/250=0.36\\)이다. 절편이 있는 단순회귀에서는 \\(r^2=R^2\\)다. 기울기가 음수이므로 \\(r=-\\sqrt{0.36}=-0.60\\)이다.",
      "pages": []
    },
    {
      "id": 18,
      "topic": "Regression standard error",
      "kind": "Exam practice · Output interpretation",
      "type": "multiple-choice",
      "stem": "What is the estimated standard deviation of the errors in satisfaction units?",
      "box": "A simple least-squares regression with an intercept relates commute satisfaction Y to commuting time X. The fitted slope is negative. Assume the usual regression conditions.\n\\[\\begin{array}{lrr}\\text{Source}&df&SS\\\\\\text{Regression}&1&90\\\\\\text{Residual}&10&160\\\\\\text{Total}&11&250\\end{array}\\]",
      "options": [
        "5.00",
        "3.81",
        "4.00",
        "16.00"
      ],
      "answer": 2,
      "explain": "잔차 평균제곱은 \\(160/10=16\\)이다. 원래 만족도 단위로 돌아가려면 \\(s_e=\\sqrt{16}=4\\)를 구한다. 16은 분산의 추정값이다.",
      "pages": []
    },
    {
      "id": 19,
      "topic": "Model significance",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "Use the F table at 5%. Which conclusion is supported?",
      "box": "A simple least-squares regression with an intercept relates commute satisfaction Y to commuting time X. The fitted slope is negative. Assume the usual regression conditions.\n\\[\\begin{array}{lrr}\\text{Source}&df&SS\\\\\\text{Regression}&1&90\\\\\\text{Residual}&10&160\\\\\\text{Total}&11&250\\end{array}\\]",
      "options": [
        "The slope is insignificant because F is about 5.63.",
        "The slope differs from zero because F is about 5.63.",
        "The slope differs from zero because F is about 9.00.",
        "The slope is insignificant because F is about 0.56."
      ],
      "answer": 1,
      "explain": "\\(F=(90/1)/(160/10)=5.625\\)이다. 자유도 (1, 10)의 상위 5% 값 4.96을 넘는다. 기울기 0을 기각하지만 통근 시간이 만족도 하락의 원인인지까지 보여주지는 않는다.",
      "pages": []
    },
    {
      "id": 20,
      "topic": "Diagnostics",
      "kind": "Application · Output interpretation",
      "type": "multiple-choice",
      "stem": "A reviewer sees residuals narrowly clustered at short commutes but widely dispersed at long commutes, centered near zero throughout. Which assumption is most directly in doubt?",
      "box": "A simple least-squares regression with an intercept relates commute satisfaction Y to commuting time X. The fitted slope is negative. Assume the usual regression conditions.\n\\[\\begin{array}{lrr}\\text{Source}&df&SS\\\\\\text{Regression}&1&90\\\\\\text{Residual}&10&160\\\\\\text{Total}&11&250\\end{array}\\]",
      "options": [
        "Constant error variance",
        "An exactly normal predictor",
        "A zero slope under the null",
        "Equal numbers at each commuting time"
      ],
      "answer": 0,
      "explain": "잔차 중심은 여전히 0 부근이지만 통근 시간에 따라 퍼짐이 달라진다. 이는 \\(\\operatorname{Var}(\\varepsilon\\mid X)=\\sigma^2\\)라는 등분산 가정을 의심할 근거다. 설명변수 자체가 정규분포일 필요는 없다.",
      "pages": []
    }
  ]
};
