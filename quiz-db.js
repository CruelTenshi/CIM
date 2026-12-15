// 문제 파일은 db 폴더에 두고 이 목록에 file, title, storageKey, categories를 등록합니다.
// storageKey는 문제집마다 고유하게 지정하고 파일명·제목·분류를 바꿔도 유지합니다.
// contentRevision은 선택 사항이며 기본값은 1입니다.
// 단답식 문항은 개별 문제 파일에서 type을 "short-answer"로 지정합니다.
// acceptedAnswers 배열에 인정할 표현을 한 줄짜리 문자열로 모두 적습니다.
// 채점 시 띄어쓰기와 영문 대소문자 차이를 무시합니다.
// 객관식 문항은 기존 형식대로 options 배열과 0부터 시작하는 answer를 사용합니다.
window.QUIZ_DB = [
  {"file":"buss154-final-16-29-1.js","title":"경영통계 16~29차시 기말 모의고사 1","storageKey":"buss154-final-16-29-1","categories":["경영통계"]},
  {"file":"buss154-final-16-29-2.js","title":"경영통계 16~29차시 기말 모의고사 2","storageKey":"buss154-final-16-29-2","categories":["경영통계"]},
  {"file":"buss154-final-16-29-3.js","title":"경영통계 16~29차시 기말 모의고사 3","storageKey":"buss154-final-16-29-3","categories":["경영통계"]},
  {"file":"buss154-final-16-29-4.js","title":"경영통계 16~29차시 기말 모의고사 4","storageKey":"buss154-final-16-29-4","categories":["경영통계"]},
  {"file":"principles-of-economics-ii-14-29-easy.js","title":"경제원론II 14~29차시 연습문제 (하) 1","storageKey":"principles-of-economics-ii-14-29-easy","categories":["경제원론II"]},
  {"file":"principles-of-economics-ii-14-29-easy-2.js","title":"경제원론II 14~29차시 연습문제 (하) 2","storageKey":"principles-of-economics-ii-14-29-easy-2","categories":["경제원론II"]},
  {"file":"principles-of-economics-ii-14-29-easy-3.js","title":"경제원론II 14~29차시 연습문제 (하) 3","storageKey":"principles-of-economics-ii-14-29-easy-3","categories":["경제원론II"]},
  {"file":"principles-of-economics-ii-14-29-medium.js","title":"경제원론II 14~29차시 연습문제 (중)","storageKey":"principles-of-economics-ii-14-29-medium","categories":["경제원론II"]},
  {"file":"principles-of-economics-ii-14-29-medium-2.js","title":"경제원론II 14~29차시 연습문제 (중) 2","storageKey":"principles-of-economics-ii-14-29-medium-2","categories":["경제원론II"]},
  {"file":"principles-of-economics-ii-14-29-medium-3.js","title":"경제원론II 14~29차시 연습문제 (중) 3","storageKey":"principles-of-economics-ii-14-29-medium-3","categories":["경제원론II"]},
  {"file":"principles-of-economics-ii-14-29-hard-1.js","title":"경제원론II 14~29차시 연습문제 (상) 1","storageKey":"principles-of-economics-ii-14-29-hard-1","categories":["경제원론II"]},
  {"file":"principles-of-economics-ii-14-29-concepts-1.js","title":"경제원론II 14~29차시 개념 모의고사 (혼합) 1","storageKey":"principles-of-economics-ii-14-29-concepts-1","categories":["경제원론II"]},
  {"file":"crime-society-1-29-final-1.js","title":"범죄와사회 1~29차시 기말 모의고사 1","storageKey":"crime-society-1-29-final-1","categories":["범죄와사회"]},
  {"file":"crime-society-1-29-final-2.js","title":"범죄와사회 1~29차시 기말 모의고사 2","storageKey":"crime-society-1-29-final-2","categories":["범죄와사회"]},
  {"file":"crime-society-1-29-final-3.js","title":"범죄와사회 1~29차시 기말 모의고사 3","storageKey":"crime-society-1-29-final-3","categories":["범죄와사회"]}
];
