// Dữ liệu lá bài. Đổi tên nhân vật / địa điểm / hung khí ở đây. "box" = vùng cắt trong ảnh lưới [x0, x1, y0, y1].
window.GAME_DATA = {
 "sheets": {
  "char1": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075317_a612bcb3-8551-494f-b760-b9abae0fb2fe.png",
   "local": "assets/char1.png",
   "w": 1360,
   "h": 2048
  },
  "loc2": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075546_f2e3a489-1991-4d0c-a91a-bb49b1c3e0f5.png",
   "local": "assets/loc2.png",
   "w": 2048,
   "h": 1360
  },
  "weap2": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075546_25ebe3c5-0e80-4ae8-8d52-239a1d0aa456.png",
   "local": "assets/weap2.png",
   "w": 2048,
   "h": 2048
  },
  "weap3": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075548_5d78b364-a915-4d88-856b-7f1c9875cabd.png",
   "local": "assets/weap3.png",
   "w": 2048,
   "h": 2048
  },
  "vis3": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075547_43cae12c-8ab3-4a81-8f5e-bf2aa63a486f.png",
   "local": "assets/vis3.png",
   "w": 1360,
   "h": 2048
  },
  "char2": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075713_bd97f7cd-7f35-4107-bfdb-60544d0c9dae.png",
   "local": "assets/char2.png",
   "w": 1360,
   "h": 2048
  },
  "char3": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075713_34957cf9-d7dd-41f5-ae72-5794b67ea713.png",
   "local": "assets/char3.png",
   "w": 1360,
   "h": 2048
  },
  "loc1": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075715_10e6384a-d1a3-499c-8017-b22e3c2b0f48.png",
   "local": "assets/loc1.png",
   "w": 2048,
   "h": 1360
  },
  "loc3": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075712_c49decbc-979a-49e6-b40f-49eaabb7d451.png",
   "local": "assets/loc3.png",
   "w": 2048,
   "h": 1360
  },
  "weap1": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075812_3ed83d61-dcfd-4bb4-85e1-c824f08e8e90.png",
   "local": "assets/weap1.png",
   "w": 2048,
   "h": 2048
  },
  "vis1": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075813_03c2bb03-a533-4d0e-9014-46f827b6ec1c.png",
   "local": "assets/vis1.png",
   "w": 1360,
   "h": 2048
  },
  "vis2": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075813_4fac6427-df11-4e18-89e2-97ba935ed4cf.png",
   "local": "assets/vis2.png",
   "w": 1360,
   "h": 2048
  },
  "vis4": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_075812_11884f50-d6af-4152-9e3c-c524e9084021.png",
   "local": "assets/vis4.png",
   "w": 1360,
   "h": 2048
  },
  "vis5": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_080026_fa888b49-c801-40f6-997c-0b8c7dbd9cd7.png",
   "local": "assets/vis5.png",
   "w": 1360,
   "h": 2048
  },
  "vis6": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_080028_29040748-6e3d-4a6e-b808-695b72819578.png",
   "local": "assets/vis6.png",
   "w": 1360,
   "h": 2048
  },
  "vis7": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_080027_ef98c626-0937-4175-b696-1591bdbb50ad.png",
   "local": "assets/vis7.png",
   "w": 1360,
   "h": 2048
  },
  "cover": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_080025_43888a6c-e8af-44ae-b585-e531bbac036e.png",
   "local": "assets/cover.png",
   "w": 2048,
   "h": 1152
  },
  "vc1": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_100123_13a8059d-9630-41a9-825e-7c1095ad9fc6.png",
   "local": "assets/vc1.png",
   "w": 1360,
   "h": 2048
  },
  "vc2": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_100122_963051b5-bc06-4e9c-b880-500059197fdf.png",
   "local": "assets/vc2.png",
   "w": 1360,
   "h": 2048
  },
  "vc3": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_100123_b017b00e-430c-4025-89f9-027bf0983df1.png",
   "local": "assets/vc3.png",
   "w": 1360,
   "h": 2048
  },
  "vc4": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_100122_28d98fc5-24ec-43f1-919f-de5b5dbf98ee.png",
   "local": "assets/vc4.png",
   "w": 1360,
   "h": 2048
  },
  "vc5": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_100410_d6d07272-1348-4ca9-9cee-a2a4bb0bf5a9.png",
   "local": "assets/vc5.png",
   "w": 1360,
   "h": 2048
  },
  "cl1": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_102551_59267801-4b02-4517-8add-25d06a0f741e.png",
   "local": "assets/cl1.png",
   "w": 1360,
   "h": 2048
  },
  "cl2": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_102553_bdd81c17-9315-4c57-b8f3-6e8a26f50373.png",
   "local": "assets/cl2.png",
   "w": 1360,
   "h": 2048
  },
  "cl3": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_102552_89a99b81-d9c0-4203-94c4-3701ed51fb5e.png",
   "local": "assets/cl3.png",
   "w": 1360,
   "h": 2048
  },
  "cl4": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_102552_b4d06cbb-9f87-4e6d-9aac-382f40a5cc9e.png",
   "local": "assets/cl4.png",
   "w": 1360,
   "h": 2048
  },
  "char4": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_112807_f64ba216-0b73-49a5-9540-c10e47c80197.png",
   "local": "assets/char4.png",
   "w": 1360,
   "h": 2048
  },
  "char5": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_112812_df27a3d5-ce88-448a-bbb3-88c42aa647ad.png",
   "local": "assets/char5.png",
   "w": 1360,
   "h": 2048
  },
  "loc4": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_112810_2702bba4-bc70-4383-bf9c-692f794286f5.png",
   "local": "assets/loc4.png",
   "w": 2048,
   "h": 1360
  },
  "loc5": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_112811_cbe7d1a2-4ffe-4124-b97b-e8b5a29d9216.png",
   "local": "assets/loc5.png",
   "w": 2048,
   "h": 1360
  },
  "weap4": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_112908_3479eead-9f66-43f1-b998-95e1876e667f.png",
   "local": "assets/weap4.png",
   "w": 2048,
   "h": 2048
  },
  "weap5": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_112907_ceaebf27-868d-415d-813f-362f5df5022d.png",
   "local": "assets/weap5.png",
   "w": 2048,
   "h": 2048
  },
  "cl5": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_113003_b791861f-4425-4019-82e0-55418c40ff28.png",
   "local": "assets/cl5.png",
   "w": 1360,
   "h": 2048
  },
  "cl6": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_112904_eeedaa99-d2cd-45e5-a662-7e62a71304b4.png",
   "local": "assets/cl6.png",
   "w": 1360,
   "h": 2048
  },
  "cl7": {
   "remote": "https://d8j0ntlcm91z4.cloudfront.net/user_3KZx9kiRmi1On3In5gMA2lDc2Ai/hf_20261208_113002_76af91b2-4b27-4b4a-b36b-ff21512e3751.png",
   "local": "assets/cl7.png",
   "w": 1360,
   "h": 2048
  }
 },
 "char": [
  {
   "id": "c0",
   "name": "Ông Hội đồng Trần",
   "sheet": "char1",
   "n": 2,
   "col": 0,
   "row": 0,
   "desc": "Chủ phủ, giàu có và lạnh lùng",
   "box": [
    0.0082,
    0.4918,
    0.0075,
    0.4925
   ]
  },
  {
   "id": "c1",
   "name": "Bà Cả",
   "sheet": "char1",
   "n": 2,
   "col": 1,
   "row": 0,
   "desc": "Vợ cả, nắm hết chìa khóa trong nhà",
   "box": [
    0.5075,
    0.9911,
    0.0075,
    0.4925
   ]
  },
  {
   "id": "c2",
   "name": "Mợ Ba",
   "sheet": "char1",
   "n": 2,
   "col": 0,
   "row": 1,
   "desc": "Vợ lẽ trẻ đẹp, nụ cười đen nhánh",
   "box": [
    0.0082,
    0.4918,
    0.507,
    0.992
   ]
  },
  {
   "id": "c3",
   "name": "Cậu Hai",
   "sheet": "char1",
   "n": 2,
   "col": 1,
   "row": 1,
   "desc": "Con trai trưởng, du học Tây về",
   "box": [
    0.5075,
    0.9911,
    0.507,
    0.992
   ]
  },
  {
   "id": "c4",
   "name": "Cô Út",
   "sheet": "char2",
   "n": 2,
   "col": 0,
   "row": 0,
   "desc": "Con gái út, luôn ôm một cuốn sổ",
   "box": [
    0.006,
    0.4918,
    0.006,
    0.493
   ]
  },
  {
   "id": "c5",
   "name": "Thầy đồ Khổng",
   "sheet": "char2",
   "n": 2,
   "col": 1,
   "row": 0,
   "desc": "Thầy dạy chữ Nho trong phủ",
   "box": [
    0.5075,
    0.9933,
    0.006,
    0.493
   ]
  },
  {
   "id": "c6",
   "name": "Vú Năm",
   "sheet": "char2",
   "n": 2,
   "col": 0,
   "row": 1,
   "desc": "Vú nuôi già, biết mọi bí mật",
   "box": [
    0.006,
    0.4918,
    0.507,
    0.9935
   ]
  },
  {
   "id": "c7",
   "name": "Thầy lang Bảo",
   "sheet": "char2",
   "n": 2,
   "col": 1,
   "row": 1,
   "desc": "Thầy thuốc bắc, hay ghé bốc thuốc",
   "box": [
    0.5075,
    0.9933,
    0.507,
    0.9935
   ]
  },
  {
   "id": "c8",
   "name": "Bà đồng Tư",
   "sheet": "char3",
   "n": 2,
   "col": 0,
   "row": 0,
   "desc": "Bà đồng, thường lên đồng ở đình",
   "box": [
    0.0075,
    0.4918,
    0.007,
    0.4911
   ]
  },
  {
   "id": "c9",
   "name": "Kép hát Thanh",
   "sheet": "char3",
   "n": 2,
   "col": 1,
   "row": 0,
   "desc": "Kép cải lương, tình nhân bí ẩn",
   "box": [
    0.5075,
    0.9918,
    0.007,
    0.4911
   ]
  },
  {
   "id": "c10",
   "name": "Lý trưởng Hương",
   "sheet": "char3",
   "n": 2,
   "col": 0,
   "row": 1,
   "desc": "Lý trưởng tham lam của làng",
   "box": [
    0.0075,
    0.4918,
    0.5065,
    0.9925
   ]
  },
  {
   "id": "c11",
   "name": "Phu xe Tám",
   "sheet": "char3",
   "n": 2,
   "col": 1,
   "row": 1,
   "desc": "Phu xe kéo của phủ, ít nói",
   "box": [
    0.5075,
    0.9918,
    0.5065,
    0.9925
   ]
  },
  {
   "id": "c12",
   "name": "Quan Tây đồn trưởng",
   "sheet": "char4",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.006,
    0.4918,
    0.006,
    0.4925
   ],
   "desc": "Viên quan Pháp nghiêm khắc ở đồn"
  },
  {
   "id": "c13",
   "name": "Cô đào Nguyệt",
   "sheet": "char4",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.5075,
    0.9933,
    0.006,
    0.4925
   ],
   "desc": "Ả đào ca trù, giọng hát mê hoặc"
  },
  {
   "id": "c14",
   "name": "Chú Tư tiệm thuốc",
   "sheet": "char4",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.006,
    0.4918,
    0.507,
    0.9935
   ],
   "desc": "Chủ tiệm thuốc bắc người Hoa"
  },
  {
   "id": "c15",
   "name": "Sư trụ trì",
   "sheet": "char4",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.5075,
    0.9933,
    0.507,
    0.9935
   ],
   "desc": "Vị sư già ở chùa làng"
  },
  {
   "id": "c16",
   "name": "Bà Sáu bán nước",
   "sheet": "char5",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.0067,
    0.4925,
    0.006,
    0.493
   ],
   "desc": "Bán nước chè đầu ngõ, nghe hết chuyện làng"
  },
  {
   "id": "c17",
   "name": "Thằng hầu Tí",
   "sheet": "char5",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.5067,
    0.9933,
    0.006,
    0.493
   ],
   "desc": "Đứa ở nhỏ tuổi, chạy việc trong phủ"
  },
  {
   "id": "c18",
   "name": "Cụ Đồ xem quẻ",
   "sheet": "char5",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.0067,
    0.4925,
    0.5065,
    0.9935
   ],
   "desc": "Thầy bói gieo quẻ thẻ tre"
  },
  {
   "id": "c19",
   "name": "Bà mối Hai",
   "sheet": "char5",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.5067,
    0.9933,
    0.5065,
    0.9935
   ],
   "desc": "Bà mối se duyên cho cả làng"
  }
 ],
 "loc": [
  {
   "id": "l0",
   "name": "Gian thờ tổ",
   "sheet": "loc1",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.006,
    0.4925,
    0.006,
    0.4918
   ]
  },
  {
   "id": "l1",
   "name": "Giếng cổ",
   "sheet": "loc1",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.5065,
    0.9935,
    0.006,
    0.4918
   ]
  },
  {
   "id": "l2",
   "name": "Ao sen",
   "sheet": "loc1",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.006,
    0.4925,
    0.5075,
    0.9933
   ]
  },
  {
   "id": "l3",
   "name": "Kho thóc",
   "sheet": "loc1",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.5065,
    0.9935,
    0.5075,
    0.9933
   ]
  },
  {
   "id": "l4",
   "name": "Buồng the",
   "sheet": "loc2",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.006,
    0.4925,
    0.006,
    0.4911
   ]
  },
  {
   "id": "l5",
   "name": "Thư phòng",
   "sheet": "loc2",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.507,
    0.9935,
    0.006,
    0.4911
   ]
  },
  {
   "id": "l6",
   "name": "Nhà bếp",
   "sheet": "loc2",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.006,
    0.4925,
    0.5067,
    0.9933
   ]
  },
  {
   "id": "l7",
   "name": "Bến đò",
   "sheet": "loc2",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.507,
    0.9935,
    0.5067,
    0.9933
   ]
  },
  {
   "id": "l8",
   "name": "Vườn cau",
   "sheet": "loc3",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.006,
    0.4925,
    0.006,
    0.4911
   ]
  },
  {
   "id": "l9",
   "name": "Đình làng",
   "sheet": "loc3",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.507,
    0.9935,
    0.006,
    0.4911
   ]
  },
  {
   "id": "l10",
   "name": "Khu mộ gia tộc",
   "sheet": "loc3",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.006,
    0.4925,
    0.5067,
    0.9933
   ]
  },
  {
   "id": "l11",
   "name": "Gác xép",
   "sheet": "loc3",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.507,
    0.9935,
    0.5067,
    0.9933
   ]
  },
  {
   "id": "l12",
   "name": "Chùa làng",
   "sheet": "loc4",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.006,
    0.4925,
    0.006,
    0.4918
   ]
  },
  {
   "id": "l13",
   "name": "Cây đa đầu làng",
   "sheet": "loc4",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.507,
    0.9935,
    0.006,
    0.4918
   ]
  },
  {
   "id": "l14",
   "name": "Chợ phiên",
   "sheet": "loc4",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.006,
    0.4925,
    0.5067,
    0.9933
   ]
  },
  {
   "id": "l15",
   "name": "Tiệm cầm đồ",
   "sheet": "loc4",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.507,
    0.9935,
    0.5067,
    0.9933
   ]
  },
  {
   "id": "l16",
   "name": "Rạp hát",
   "sheet": "loc5",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.006,
    0.493,
    0.006,
    0.4918
   ]
  },
  {
   "id": "l17",
   "name": "Thủy đình",
   "sheet": "loc5",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.5065,
    0.9935,
    0.006,
    0.4918
   ]
  },
  {
   "id": "l18",
   "name": "Lò gạch",
   "sheet": "loc5",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.006,
    0.493,
    0.5067,
    0.9933
   ]
  },
  {
   "id": "l19",
   "name": "Cầu khỉ",
   "sheet": "loc5",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.5065,
    0.9935,
    0.5067,
    0.9933
   ]
  }
 ],
 "weap": [
  {
   "id": "w0",
   "name": "Trâm bạc",
   "sheet": "weap1",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.007,
    0.493,
    0.007,
    0.4925
   ]
  },
  {
   "id": "w1",
   "name": "Khăn lụa đào",
   "sheet": "weap1",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.507,
    0.993,
    0.007,
    0.4925
   ]
  },
  {
   "id": "w2",
   "name": "Chén rượu độc",
   "sheet": "weap1",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.007,
    0.493,
    0.5065,
    0.993
   ]
  },
  {
   "id": "w3",
   "name": "Tẩu thuốc phiện",
   "sheet": "weap1",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.507,
    0.993,
    0.5065,
    0.993
   ]
  },
  {
   "id": "w4",
   "name": "Dao bổ cau",
   "sheet": "weap2",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.007,
    0.4925,
    0.007,
    0.4925
   ]
  },
  {
   "id": "w5",
   "name": "Chày giã gạo",
   "sheet": "weap2",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.507,
    0.9925,
    0.007,
    0.4925
   ]
  },
  {
   "id": "w6",
   "name": "Dây gàu",
   "sheet": "weap2",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.007,
    0.4925,
    0.5065,
    0.9925
   ]
  },
  {
   "id": "w7",
   "name": "Lư hương đồng",
   "sheet": "weap2",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.507,
    0.9925,
    0.5065,
    0.9925
   ]
  },
  {
   "id": "w8",
   "name": "Kéo thợ may",
   "sheet": "weap3",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.0075,
    0.492,
    0.0075,
    0.492
   ]
  },
  {
   "id": "w9",
   "name": "Đòn gánh",
   "sheet": "weap3",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.5075,
    0.992,
    0.0075,
    0.492
   ]
  },
  {
   "id": "w10",
   "name": "Siêu sắc thuốc",
   "sheet": "weap3",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.0075,
    0.492,
    0.5075,
    0.992
   ]
  },
  {
   "id": "w11",
   "name": "Kim chỉ tẩm độc",
   "sheet": "weap3",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.5075,
    0.992,
    0.5075,
    0.992
   ]
  },
  {
   "id": "w12",
   "name": "Súng kíp",
   "sheet": "weap4",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.006,
    0.4925,
    0.006,
    0.4925
   ]
  },
  {
   "id": "w13",
   "name": "Liềm cắt lúa",
   "sheet": "weap4",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.507,
    0.9935,
    0.006,
    0.4925
   ]
  },
  {
   "id": "w14",
   "name": "Bình vôi",
   "sheet": "weap4",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.006,
    0.4925,
    0.5065,
    0.9935
   ]
  },
  {
   "id": "w15",
   "name": "Gối thêu",
   "sheet": "weap4",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.507,
    0.9935,
    0.5065,
    0.9935
   ]
  },
  {
   "id": "w16",
   "name": "Thạch tín",
   "sheet": "weap5",
   "n": 2,
   "col": 0,
   "row": 0,
   "box": [
    0.0065,
    0.493,
    0.0065,
    0.493
   ]
  },
  {
   "id": "w17",
   "name": "Roi mây",
   "sheet": "weap5",
   "n": 2,
   "col": 1,
   "row": 0,
   "box": [
    0.507,
    0.9935,
    0.0065,
    0.493
   ]
  },
  {
   "id": "w18",
   "name": "Đèn dầu",
   "sheet": "weap5",
   "n": 2,
   "col": 0,
   "row": 1,
   "box": [
    0.0065,
    0.493,
    0.5065,
    0.9935
   ]
  },
  {
   "id": "w19",
   "name": "Ấm trà độc",
   "sheet": "weap5",
   "n": 2,
   "col": 1,
   "row": 1,
   "box": [
    0.507,
    0.9935,
    0.5065,
    0.9935
   ]
  }
 ],
 "vision": [
  {
   "id": "v0",
   "sheet": "vis1",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "abstract",
   "box": [
    0.0075,
    0.3234,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v1",
   "sheet": "vis1",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "abstract",
   "box": [
    0.3413,
    0.658,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v2",
   "sheet": "vis1",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "abstract",
   "box": [
    0.6751,
    0.9918,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v3",
   "sheet": "vis1",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "abstract",
   "box": [
    0.0075,
    0.3234,
    0.34,
    0.6586
   ]
  },
  {
   "id": "v4",
   "sheet": "vis1",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "abstract",
   "box": [
    0.3413,
    0.658,
    0.34,
    0.6586
   ]
  },
  {
   "id": "v5",
   "sheet": "vis1",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "abstract",
   "box": [
    0.6751,
    0.9918,
    0.34,
    0.6586
   ]
  },
  {
   "id": "v6",
   "sheet": "vis1",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "abstract",
   "box": [
    0.0075,
    0.3234,
    0.674,
    0.9925
   ]
  },
  {
   "id": "v7",
   "sheet": "vis1",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "abstract",
   "box": [
    0.3413,
    0.658,
    0.674,
    0.9925
   ]
  },
  {
   "id": "v8",
   "sheet": "vis1",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "abstract",
   "box": [
    0.6751,
    0.9918,
    0.674,
    0.9925
   ]
  },
  {
   "id": "v9",
   "sheet": "vis2",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "abstract",
   "box": [
    0.0082,
    0.3234,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v10",
   "sheet": "vis2",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "abstract",
   "box": [
    0.3413,
    0.6572,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v11",
   "sheet": "vis2",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "abstract",
   "box": [
    0.6759,
    0.9911,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v12",
   "sheet": "vis2",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "abstract",
   "box": [
    0.0082,
    0.3234,
    0.3405,
    0.6576
   ]
  },
  {
   "id": "v13",
   "sheet": "vis2",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "abstract",
   "box": [
    0.3413,
    0.6572,
    0.3405,
    0.6576
   ]
  },
  {
   "id": "v14",
   "sheet": "vis2",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "abstract",
   "box": [
    0.6759,
    0.9911,
    0.3405,
    0.6576
   ]
  },
  {
   "id": "v15",
   "sheet": "vis2",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "abstract",
   "box": [
    0.0082,
    0.3234,
    0.6735,
    0.992
   ]
  },
  {
   "id": "v16",
   "sheet": "vis2",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "abstract",
   "box": [
    0.3413,
    0.6572,
    0.6735,
    0.992
   ]
  },
  {
   "id": "v17",
   "sheet": "vis2",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "abstract",
   "box": [
    0.6759,
    0.9911,
    0.6735,
    0.992
   ]
  },
  {
   "id": "v18",
   "sheet": "vis3",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "abstract",
   "box": [
    0.0067,
    0.3565,
    0.008,
    0.3241
   ]
  },
  {
   "id": "v19",
   "sheet": "vis3",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "abstract",
   "box": [
    0.3729,
    0.6837,
    0.008,
    0.3241
   ]
  },
  {
   "id": "v20",
   "sheet": "vis3",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "abstract",
   "box": [
    0.7001,
    0.9933,
    0.008,
    0.3241
   ]
  },
  {
   "id": "v21",
   "sheet": "vis3",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "abstract",
   "box": [
    0.0067,
    0.3565,
    0.3395,
    0.6293
   ]
  },
  {
   "id": "v22",
   "sheet": "vis3",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "abstract",
   "box": [
    0.3729,
    0.6837,
    0.3395,
    0.6293
   ]
  },
  {
   "id": "v23",
   "sheet": "vis3",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "abstract",
   "box": [
    0.7001,
    0.9933,
    0.3395,
    0.6293
   ]
  },
  {
   "id": "v24",
   "sheet": "vis3",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "abstract",
   "box": [
    0.0067,
    0.3565,
    0.6447,
    0.992
   ]
  },
  {
   "id": "v25",
   "sheet": "vis3",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "abstract",
   "box": [
    0.3729,
    0.6837,
    0.6447,
    0.992
   ]
  },
  {
   "id": "v26",
   "sheet": "vis3",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "abstract",
   "box": [
    0.7001,
    0.9933,
    0.6447,
    0.992
   ]
  },
  {
   "id": "v27",
   "sheet": "vis4",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "abstract",
   "box": [
    0.0075,
    0.3227,
    0.0065,
    0.3246
   ]
  },
  {
   "id": "v28",
   "sheet": "vis4",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "abstract",
   "box": [
    0.3413,
    0.6572,
    0.0065,
    0.3246
   ]
  },
  {
   "id": "v29",
   "sheet": "vis4",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "abstract",
   "box": [
    0.6759,
    0.9911,
    0.0065,
    0.3246
   ]
  },
  {
   "id": "v30",
   "sheet": "vis4",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "abstract",
   "box": [
    0.0075,
    0.3227,
    0.34,
    0.6576
   ]
  },
  {
   "id": "v31",
   "sheet": "vis4",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "abstract",
   "box": [
    0.3413,
    0.6572,
    0.34,
    0.6576
   ]
  },
  {
   "id": "v32",
   "sheet": "vis4",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "abstract",
   "box": [
    0.6759,
    0.9911,
    0.34,
    0.6576
   ]
  },
  {
   "id": "v33",
   "sheet": "vis4",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "abstract",
   "box": [
    0.0075,
    0.3227,
    0.6735,
    0.9925
   ]
  },
  {
   "id": "v34",
   "sheet": "vis4",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "abstract",
   "box": [
    0.3413,
    0.6572,
    0.6735,
    0.9925
   ]
  },
  {
   "id": "v35",
   "sheet": "vis4",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "abstract",
   "box": [
    0.6759,
    0.9911,
    0.6735,
    0.9925
   ]
  },
  {
   "id": "v36",
   "sheet": "vis5",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "abstract",
   "box": [
    0.006,
    0.3227,
    0.0065,
    0.3246
   ]
  },
  {
   "id": "v37",
   "sheet": "vis5",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "abstract",
   "box": [
    0.3406,
    0.658,
    0.0065,
    0.3246
   ]
  },
  {
   "id": "v38",
   "sheet": "vis5",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "abstract",
   "box": [
    0.6766,
    0.9933,
    0.0065,
    0.3246
   ]
  },
  {
   "id": "v39",
   "sheet": "vis5",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "abstract",
   "box": [
    0.006,
    0.3227,
    0.34,
    0.6581
   ]
  },
  {
   "id": "v40",
   "sheet": "vis5",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "abstract",
   "box": [
    0.3406,
    0.658,
    0.34,
    0.6581
   ]
  },
  {
   "id": "v41",
   "sheet": "vis5",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "abstract",
   "box": [
    0.6766,
    0.9933,
    0.34,
    0.6581
   ]
  },
  {
   "id": "v42",
   "sheet": "vis5",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "abstract",
   "box": [
    0.006,
    0.3227,
    0.674,
    0.992
   ]
  },
  {
   "id": "v43",
   "sheet": "vis5",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "abstract",
   "box": [
    0.3406,
    0.658,
    0.674,
    0.992
   ]
  },
  {
   "id": "v44",
   "sheet": "vis5",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "abstract",
   "box": [
    0.6766,
    0.9933,
    0.674,
    0.992
   ]
  },
  {
   "id": "v45",
   "sheet": "vis6",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "abstract",
   "box": [
    0.006,
    0.3249,
    0.006,
    0.3255
   ]
  },
  {
   "id": "v46",
   "sheet": "vis6",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "abstract",
   "box": [
    0.3406,
    0.6587,
    0.006,
    0.3255
   ]
  },
  {
   "id": "v47",
   "sheet": "vis6",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "abstract",
   "box": [
    0.6744,
    0.9925,
    0.006,
    0.3255
   ]
  },
  {
   "id": "v48",
   "sheet": "vis6",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "abstract",
   "box": [
    0.006,
    0.3249,
    0.34,
    0.6586
   ]
  },
  {
   "id": "v49",
   "sheet": "vis6",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "abstract",
   "box": [
    0.3406,
    0.6587,
    0.34,
    0.6586
   ]
  },
  {
   "id": "v50",
   "sheet": "vis6",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "abstract",
   "box": [
    0.6744,
    0.9925,
    0.34,
    0.6586
   ]
  },
  {
   "id": "v51",
   "sheet": "vis6",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "abstract",
   "box": [
    0.006,
    0.3249,
    0.6735,
    0.9935
   ]
  },
  {
   "id": "v52",
   "sheet": "vis6",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "abstract",
   "box": [
    0.3406,
    0.6587,
    0.6735,
    0.9935
   ]
  },
  {
   "id": "v53",
   "sheet": "vis6",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "abstract",
   "box": [
    0.6744,
    0.9925,
    0.6735,
    0.9935
   ]
  },
  {
   "id": "v54",
   "sheet": "vis7",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "abstract",
   "box": [
    0.0067,
    0.3249,
    0.0065,
    0.3255
   ]
  },
  {
   "id": "v55",
   "sheet": "vis7",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "abstract",
   "box": [
    0.3406,
    0.6587,
    0.0065,
    0.3255
   ]
  },
  {
   "id": "v56",
   "sheet": "vis7",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "abstract",
   "box": [
    0.6744,
    0.9918,
    0.0065,
    0.3255
   ]
  },
  {
   "id": "v57",
   "sheet": "vis7",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "abstract",
   "box": [
    0.0067,
    0.3249,
    0.34,
    0.659
   ]
  },
  {
   "id": "v58",
   "sheet": "vis7",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "abstract",
   "box": [
    0.3406,
    0.6587,
    0.34,
    0.659
   ]
  },
  {
   "id": "v59",
   "sheet": "vis7",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "abstract",
   "box": [
    0.6744,
    0.9918,
    0.34,
    0.659
   ]
  },
  {
   "id": "v60",
   "sheet": "vis7",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "abstract",
   "box": [
    0.0067,
    0.3249,
    0.6735,
    0.993
   ]
  },
  {
   "id": "v61",
   "sheet": "vis7",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "abstract",
   "box": [
    0.3406,
    0.6587,
    0.6735,
    0.993
   ]
  },
  {
   "id": "v62",
   "sheet": "vis7",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "abstract",
   "box": [
    0.6744,
    0.9918,
    0.6735,
    0.993
   ]
  },
  {
   "id": "v63",
   "sheet": "vc1",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "clear",
   "box": [
    0.0075,
    0.3249,
    0.007,
    0.3255
   ]
  },
  {
   "id": "v64",
   "sheet": "vc1",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "clear",
   "box": [
    0.3406,
    0.658,
    0.007,
    0.3255
   ]
  },
  {
   "id": "v65",
   "sheet": "vc1",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "clear",
   "box": [
    0.6736,
    0.9918,
    0.007,
    0.3255
   ]
  },
  {
   "id": "v66",
   "sheet": "vc1",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "clear",
   "box": [
    0.0075,
    0.3249,
    0.34,
    0.6581
   ]
  },
  {
   "id": "v67",
   "sheet": "vc1",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "clear",
   "box": [
    0.3406,
    0.658,
    0.34,
    0.6581
   ]
  },
  {
   "id": "v68",
   "sheet": "vc1",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "clear",
   "box": [
    0.6736,
    0.9918,
    0.34,
    0.6581
   ]
  },
  {
   "id": "v69",
   "sheet": "vc1",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "clear",
   "box": [
    0.0075,
    0.3249,
    0.673,
    0.993
   ]
  },
  {
   "id": "v70",
   "sheet": "vc1",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "clear",
   "box": [
    0.3406,
    0.658,
    0.673,
    0.993
   ]
  },
  {
   "id": "v71",
   "sheet": "vc1",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "clear",
   "box": [
    0.6736,
    0.9918,
    0.673,
    0.993
   ]
  },
  {
   "id": "v72",
   "sheet": "vc2",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "clear",
   "box": [
    0.0075,
    0.3249,
    0.007,
    0.3255
   ]
  },
  {
   "id": "v73",
   "sheet": "vc2",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "clear",
   "box": [
    0.3413,
    0.658,
    0.007,
    0.3255
   ]
  },
  {
   "id": "v74",
   "sheet": "vc2",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "clear",
   "box": [
    0.6744,
    0.9918,
    0.007,
    0.3255
   ]
  },
  {
   "id": "v75",
   "sheet": "vc2",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "clear",
   "box": [
    0.0075,
    0.3249,
    0.3405,
    0.6586
   ]
  },
  {
   "id": "v76",
   "sheet": "vc2",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "clear",
   "box": [
    0.3413,
    0.658,
    0.3405,
    0.6586
   ]
  },
  {
   "id": "v77",
   "sheet": "vc2",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "clear",
   "box": [
    0.6744,
    0.9918,
    0.3405,
    0.6586
   ]
  },
  {
   "id": "v78",
   "sheet": "vc2",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "clear",
   "box": [
    0.0075,
    0.3249,
    0.674,
    0.9925
   ]
  },
  {
   "id": "v79",
   "sheet": "vc2",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "clear",
   "box": [
    0.3413,
    0.658,
    0.674,
    0.9925
   ]
  },
  {
   "id": "v80",
   "sheet": "vc2",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "clear",
   "box": [
    0.6744,
    0.9918,
    0.674,
    0.9925
   ]
  },
  {
   "id": "v81",
   "sheet": "vc3",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "clear",
   "box": [
    0.0089,
    0.3249,
    0.008,
    0.3251
   ]
  },
  {
   "id": "v82",
   "sheet": "vc3",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "clear",
   "box": [
    0.3413,
    0.6572,
    0.008,
    0.3251
   ]
  },
  {
   "id": "v83",
   "sheet": "vc3",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "clear",
   "box": [
    0.6744,
    0.9903,
    0.008,
    0.3251
   ]
  },
  {
   "id": "v84",
   "sheet": "vc3",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "clear",
   "box": [
    0.0089,
    0.3249,
    0.3405,
    0.6576
   ]
  },
  {
   "id": "v85",
   "sheet": "vc3",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "clear",
   "box": [
    0.3413,
    0.6572,
    0.3405,
    0.6576
   ]
  },
  {
   "id": "v86",
   "sheet": "vc3",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "clear",
   "box": [
    0.6744,
    0.9903,
    0.3405,
    0.6576
   ]
  },
  {
   "id": "v87",
   "sheet": "vc3",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "clear",
   "box": [
    0.0089,
    0.3249,
    0.674,
    0.9916
   ]
  },
  {
   "id": "v88",
   "sheet": "vc3",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "clear",
   "box": [
    0.3413,
    0.6572,
    0.674,
    0.9916
   ]
  },
  {
   "id": "v89",
   "sheet": "vc3",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "clear",
   "box": [
    0.6744,
    0.9903,
    0.674,
    0.9916
   ]
  },
  {
   "id": "v90",
   "sheet": "vc4",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "clear",
   "box": [
    0.0075,
    0.3227,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v91",
   "sheet": "vc4",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "clear",
   "box": [
    0.342,
    0.6572,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v92",
   "sheet": "vc4",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "clear",
   "box": [
    0.6759,
    0.9918,
    0.007,
    0.3246
   ]
  },
  {
   "id": "v93",
   "sheet": "vc4",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "clear",
   "box": [
    0.0075,
    0.3227,
    0.341,
    0.6586
   ]
  },
  {
   "id": "v94",
   "sheet": "vc4",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "clear",
   "box": [
    0.342,
    0.6572,
    0.341,
    0.6586
   ]
  },
  {
   "id": "v95",
   "sheet": "vc4",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "clear",
   "box": [
    0.6759,
    0.9918,
    0.341,
    0.6586
   ]
  },
  {
   "id": "v96",
   "sheet": "vc4",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "clear",
   "box": [
    0.0075,
    0.3227,
    0.6749,
    0.9925
   ]
  },
  {
   "id": "v97",
   "sheet": "vc4",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "clear",
   "box": [
    0.342,
    0.6572,
    0.6749,
    0.9925
   ]
  },
  {
   "id": "v98",
   "sheet": "vc4",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "clear",
   "box": [
    0.6759,
    0.9918,
    0.6749,
    0.9925
   ]
  },
  {
   "id": "v99",
   "sheet": "vc5",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "clear",
   "box": [
    0.0082,
    0.3249,
    0.0075,
    0.3246
   ]
  },
  {
   "id": "v100",
   "sheet": "vc5",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "clear",
   "box": [
    0.3413,
    0.658,
    0.0075,
    0.3246
   ]
  },
  {
   "id": "v101",
   "sheet": "vc5",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "clear",
   "box": [
    0.6744,
    0.9911,
    0.0075,
    0.3246
   ]
  },
  {
   "id": "v102",
   "sheet": "vc5",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "clear",
   "box": [
    0.0082,
    0.3249,
    0.339,
    0.6317
   ]
  },
  {
   "id": "v103",
   "sheet": "vc5",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "clear",
   "box": [
    0.3413,
    0.658,
    0.339,
    0.6317
   ]
  },
  {
   "id": "v104",
   "sheet": "vc5",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "clear",
   "box": [
    0.6744,
    0.9911,
    0.339,
    0.6317
   ]
  },
  {
   "id": "v105",
   "sheet": "vc5",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "clear",
   "box": [
    0.0082,
    0.3249,
    0.6466,
    0.9925
   ]
  },
  {
   "id": "v106",
   "sheet": "vc5",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "clear",
   "box": [
    0.3413,
    0.658,
    0.6466,
    0.9925
   ]
  },
  {
   "id": "v107",
   "sheet": "vc5",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "clear",
   "box": [
    0.6744,
    0.9911,
    0.6466,
    0.9925
   ]
  },
  {
   "id": "v108",
   "sheet": "cl1",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.006,
    0.3255
   ],
   "hint": "c0"
  },
  {
   "id": "v109",
   "sheet": "cl1",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "close",
   "box": [
    0.3406,
    0.6587,
    0.006,
    0.3255
   ],
   "hint": "c1"
  },
  {
   "id": "v110",
   "sheet": "cl1",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "close",
   "box": [
    0.6744,
    0.9933,
    0.006,
    0.3255
   ],
   "hint": "c2"
  },
  {
   "id": "v111",
   "sheet": "cl1",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.34,
    0.6581
   ],
   "hint": "c3"
  },
  {
   "id": "v112",
   "sheet": "cl1",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "close",
   "box": [
    0.3406,
    0.6587,
    0.34,
    0.6581
   ],
   "hint": "c4"
  },
  {
   "id": "v113",
   "sheet": "cl1",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "close",
   "box": [
    0.6744,
    0.9933,
    0.34,
    0.6581
   ],
   "hint": "c5"
  },
  {
   "id": "v114",
   "sheet": "cl1",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.6725,
    0.9935
   ],
   "hint": "c6"
  },
  {
   "id": "v115",
   "sheet": "cl1",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "close",
   "box": [
    0.3406,
    0.6587,
    0.6725,
    0.9935
   ],
   "hint": "c7"
  },
  {
   "id": "v116",
   "sheet": "cl1",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "close",
   "box": [
    0.6744,
    0.9933,
    0.6725,
    0.9935
   ],
   "hint": "c8"
  },
  {
   "id": "v117",
   "sheet": "cl2",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "close",
   "box": [
    0.0075,
    0.3293,
    0.0065,
    0.3255
   ],
   "hint": "c9"
  },
  {
   "id": "v118",
   "sheet": "cl2",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "close",
   "box": [
    0.3435,
    0.655,
    0.0065,
    0.3255
   ],
   "hint": "c10"
  },
  {
   "id": "v119",
   "sheet": "cl2",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "close",
   "box": [
    0.6692,
    0.9918,
    0.0065,
    0.3255
   ],
   "hint": "c11"
  },
  {
   "id": "v120",
   "sheet": "cl2",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "close",
   "box": [
    0.0075,
    0.3293,
    0.3385,
    0.659
   ],
   "hint": "l0"
  },
  {
   "id": "v121",
   "sheet": "cl2",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "close",
   "box": [
    0.3435,
    0.655,
    0.3385,
    0.659
   ],
   "hint": "l1"
  },
  {
   "id": "v122",
   "sheet": "cl2",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "close",
   "box": [
    0.6692,
    0.9918,
    0.3385,
    0.659
   ],
   "hint": "l2"
  },
  {
   "id": "v123",
   "sheet": "cl2",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "close",
   "box": [
    0.0075,
    0.3293,
    0.6725,
    0.993
   ],
   "hint": "l3"
  },
  {
   "id": "v124",
   "sheet": "cl2",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "close",
   "box": [
    0.3435,
    0.655,
    0.6725,
    0.993
   ],
   "hint": "l4"
  },
  {
   "id": "v125",
   "sheet": "cl2",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "close",
   "box": [
    0.6692,
    0.9918,
    0.6725,
    0.993
   ],
   "hint": "l5"
  },
  {
   "id": "v126",
   "sheet": "cl3",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.006,
    0.326
   ],
   "hint": "l6"
  },
  {
   "id": "v127",
   "sheet": "cl3",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.006,
    0.326
   ],
   "hint": "l7"
  },
  {
   "id": "v128",
   "sheet": "cl3",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "close",
   "box": [
    0.6736,
    0.9933,
    0.006,
    0.326
   ],
   "hint": "l8"
  },
  {
   "id": "v129",
   "sheet": "cl3",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.34,
    0.6595
   ],
   "hint": "l9"
  },
  {
   "id": "v130",
   "sheet": "cl3",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.34,
    0.6595
   ],
   "hint": "l10"
  },
  {
   "id": "v131",
   "sheet": "cl3",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "close",
   "box": [
    0.6736,
    0.9933,
    0.34,
    0.6595
   ],
   "hint": "l11"
  },
  {
   "id": "v132",
   "sheet": "cl3",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.6735,
    0.9935
   ],
   "hint": "w0"
  },
  {
   "id": "v133",
   "sheet": "cl3",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.6735,
    0.9935
   ],
   "hint": "w1"
  },
  {
   "id": "v134",
   "sheet": "cl3",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "close",
   "box": [
    0.6736,
    0.9933,
    0.6735,
    0.9935
   ],
   "hint": "w2"
  },
  {
   "id": "v135",
   "sheet": "cl4",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "close",
   "box": [
    0.0075,
    0.3249,
    0.007,
    0.3255
   ],
   "hint": "w3"
  },
  {
   "id": "v136",
   "sheet": "cl4",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "close",
   "box": [
    0.3406,
    0.658,
    0.007,
    0.3255
   ],
   "hint": "w4"
  },
  {
   "id": "v137",
   "sheet": "cl4",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "close",
   "box": [
    0.6744,
    0.9918,
    0.007,
    0.3255
   ],
   "hint": "w5"
  },
  {
   "id": "v138",
   "sheet": "cl4",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "close",
   "box": [
    0.0075,
    0.3249,
    0.3405,
    0.659
   ],
   "hint": "w6"
  },
  {
   "id": "v139",
   "sheet": "cl4",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "close",
   "box": [
    0.3406,
    0.658,
    0.3405,
    0.659
   ],
   "hint": "w7"
  },
  {
   "id": "v140",
   "sheet": "cl4",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "close",
   "box": [
    0.6744,
    0.9918,
    0.3405,
    0.659
   ],
   "hint": "w8"
  },
  {
   "id": "v141",
   "sheet": "cl4",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "close",
   "box": [
    0.0075,
    0.3249,
    0.674,
    0.9925
   ],
   "hint": "w9"
  },
  {
   "id": "v142",
   "sheet": "cl4",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "close",
   "box": [
    0.3406,
    0.658,
    0.674,
    0.9925
   ],
   "hint": "w10"
  },
  {
   "id": "v143",
   "sheet": "cl4",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "close",
   "box": [
    0.6744,
    0.9918,
    0.674,
    0.9925
   ],
   "hint": "w11"
  },
  {
   "id": "v144",
   "sheet": "cl5",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "close",
   "box": [
    0.0075,
    0.3256,
    0.007,
    0.3265
   ],
   "hint": "c12"
  },
  {
   "id": "v145",
   "sheet": "cl5",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.007,
    0.3265
   ],
   "hint": "c13"
  },
  {
   "id": "v146",
   "sheet": "cl5",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "close",
   "box": [
    0.6729,
    0.9918,
    0.007,
    0.3265
   ],
   "hint": "c14"
  },
  {
   "id": "v147",
   "sheet": "cl5",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "close",
   "box": [
    0.0075,
    0.3256,
    0.34,
    0.6595
   ],
   "hint": "c15"
  },
  {
   "id": "v148",
   "sheet": "cl5",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.34,
    0.6595
   ],
   "hint": "c16"
  },
  {
   "id": "v149",
   "sheet": "cl5",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "close",
   "box": [
    0.6729,
    0.9918,
    0.34,
    0.6595
   ],
   "hint": "c17"
  },
  {
   "id": "v150",
   "sheet": "cl5",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "close",
   "box": [
    0.0075,
    0.3256,
    0.673,
    0.9925
   ],
   "hint": "c18"
  },
  {
   "id": "v151",
   "sheet": "cl5",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.673,
    0.9925
   ],
   "hint": "c19"
  },
  {
   "id": "v152",
   "sheet": "cl5",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "close",
   "box": [
    0.6729,
    0.9918,
    0.673,
    0.9925
   ],
   "hint": "l12"
  },
  {
   "id": "v153",
   "sheet": "cl6",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.006,
    0.3255
   ],
   "hint": "l13"
  },
  {
   "id": "v154",
   "sheet": "cl6",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.006,
    0.3255
   ],
   "hint": "l14"
  },
  {
   "id": "v155",
   "sheet": "cl6",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "close",
   "box": [
    0.6736,
    0.9933,
    0.006,
    0.3255
   ],
   "hint": "l15"
  },
  {
   "id": "v156",
   "sheet": "cl6",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.3395,
    0.6586
   ],
   "hint": "l16"
  },
  {
   "id": "v157",
   "sheet": "cl6",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.3395,
    0.6586
   ],
   "hint": "l17"
  },
  {
   "id": "v158",
   "sheet": "cl6",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "close",
   "box": [
    0.6736,
    0.9933,
    0.3395,
    0.6586
   ],
   "hint": "l18"
  },
  {
   "id": "v159",
   "sheet": "cl6",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "close",
   "box": [
    0.006,
    0.3249,
    0.6725,
    0.9935
   ],
   "hint": "l19"
  },
  {
   "id": "v160",
   "sheet": "cl6",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "close",
   "box": [
    0.3398,
    0.6587,
    0.6725,
    0.9935
   ],
   "hint": "w12"
  },
  {
   "id": "v161",
   "sheet": "cl6",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "close",
   "box": [
    0.6736,
    0.9933,
    0.6725,
    0.9935
   ],
   "hint": "w13"
  },
  {
   "id": "v162",
   "sheet": "cl7",
   "n": 3,
   "col": 0,
   "row": 0,
   "set": "close",
   "box": [
    0.0067,
    0.3256,
    0.0065,
    0.3251
   ],
   "hint": "w14"
  },
  {
   "id": "v163",
   "sheet": "cl7",
   "n": 3,
   "col": 1,
   "row": 0,
   "set": "close",
   "box": [
    0.3398,
    0.6594,
    0.0065,
    0.3251
   ],
   "hint": "w15"
  },
  {
   "id": "v164",
   "sheet": "cl7",
   "n": 3,
   "col": 2,
   "row": 0,
   "set": "close",
   "box": [
    0.6729,
    0.9925,
    0.0065,
    0.3251
   ],
   "hint": "w16"
  },
  {
   "id": "v165",
   "sheet": "cl7",
   "n": 3,
   "col": 0,
   "row": 1,
   "set": "close",
   "box": [
    0.0067,
    0.3256,
    0.3385,
    0.6586
   ],
   "hint": "w17"
  },
  {
   "id": "v166",
   "sheet": "cl7",
   "n": 3,
   "col": 1,
   "row": 1,
   "set": "close",
   "box": [
    0.3398,
    0.6594,
    0.3385,
    0.6586
   ],
   "hint": "w18"
  },
  {
   "id": "v167",
   "sheet": "cl7",
   "n": 3,
   "col": 2,
   "row": 1,
   "set": "close",
   "box": [
    0.6729,
    0.9925,
    0.3385,
    0.6586
   ],
   "hint": "w19"
  },
  {
   "id": "v168",
   "sheet": "cl7",
   "n": 3,
   "col": 0,
   "row": 2,
   "set": "clear",
   "box": [
    0.0067,
    0.3256,
    0.672,
    0.993
   ]
  },
  {
   "id": "v169",
   "sheet": "cl7",
   "n": 3,
   "col": 1,
   "row": 2,
   "set": "clear",
   "box": [
    0.3398,
    0.6594,
    0.672,
    0.993
   ]
  },
  {
   "id": "v170",
   "sheet": "cl7",
   "n": 3,
   "col": 2,
   "row": 2,
   "set": "clear",
   "box": [
    0.6729,
    0.9925,
    0.672,
    0.993
   ]
  }
 ]
};
