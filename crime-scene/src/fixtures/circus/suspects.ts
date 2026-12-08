import type { SuspectType, VictimType } from "@/types";

export const circusSuspects: SuspectType[] = [
  {
    name: "로디",
    image: "/image/scenario/circus/profile/rody.webp",
    age: "???",
    gender: "male",
    job: "연구소장",
    description:
      "저는 로디입니다. 에디연구소를 이끌고 있죠. 저희 신약이 좋은 성과를 내는 건 기쁜 일입니다. 물론, 제가 개발을 이끌었으니 어느 정도는 당연한 결과겠지만요. 후후, 앞으로도 모두에게 도움이 될 연구를 이어가겠습니다.",
    statement:
      "유명한 서커스라고 해서 구경하러 왔습니다만 너무 피곤하더군요. 트럭에서 자다가 그만 서커스를 보지도 못했습니다. 그래도 단장님이라도 뵈려고 했지만… 이런 일이 일어날 줄 제가 어떻게 알았겠습니까?",
  },
  {
    name: "트릭시",
    image: "/image/scenario/circus/profile/trixie.webp",
    age: "???",
    gender: "female",
    job: "관객",
    description:
      "저는 트릭시라고 해요. 그냥 평범한 관객인데.. 왜 제가 의심 받아야 하는 거죠? 집에 보내주세요!",
    statement:
      "저는 평범한 관객이라니까요! 관객이 서커스를 보러 왔지, 뭐하러 왔겠어요? 8시 30분부터는 서커스장 밖에 있었어요. 왜 경비원한테 잡혀 있었냐고요? 저도 진짜 억울하다니까요! 저 경비원, 꼭 민원 넣을 거에요!",
  },
  {
    name: "레이놀드",
    image: "/image/scenario/circus/profile/reynold.webp",
    age: "???",
    gender: "male",
    job: "사육사",
    description:
      "저는 이 서커스의 사육사인 레이놀드라고 합니다. 주로 단장님을 돕고 인간들을 훈련하는 역할을 맡고 있습니다.",
    statement:
      "오늘도 평소처럼 서커스 공연 준비를 하고 있었습니다. 단장님께서도 평소와 다를 바 없어 보이셨고요. 공연이 시작된 뒤에는 각자 맡은 파트를 진행하느라 뵙지 못했지만 공연은 별다른 문제 없이 진행됐습니다. 마지막에는 분명 인간이 매달려 있어야 했는데… 어째서 단장님이 그곳에 있었는지, 정말 모르겠습니다.",
  },
  {
    name: "빅 보스",
    image: "/image/scenario/circus/profile/big_boss.webp",
    age: "???",
    gender: "male",
    job: "투자자",
    description:
      "자네는 누군가? 내 이름? 그냥 ‘빅 보스’라고 부르게나. 나에 대해 알려고 하면 위험해질 거라네.",
    statement:
      "난 이곳의 서커스를 좋아해서 자주 보러온다네. 오늘도 내 자리에서 계속 지켜보고 있었지. 흐음.. 왜 그리 집요하게 물어보는 게지? 날 의심하는 겐가?",
  },
];

export const circusVictim: VictimType = {
  name: "프레디",
  image: "/image/scenario/circus/profile/freddy.webp",
  age: "???",
  gender: "male",
  job: "서커스 단장",
  description: "인간 서커스의 단장",
  statement: "",
};
