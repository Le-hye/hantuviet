t=open('n1.txt').read()
add={
'BD98':['星期五晚上，我常常和同学们去饭店吃饭，我们喜欢吃饺子。|Tối thứ Sáu, tôi thường cùng các bạn đi nhà hàng ăn cơm, chúng tôi thích ăn sủi cảo.','我想明年也在这儿学习。|Tôi muốn năm sau vẫn học ở đây.'],
'BD99':['我们还买了一些米饭和菜，晚上妈妈要给爸爸做中国菜。|Chúng tôi còn mua ít gạo và rau, tối nay mẹ sẽ nấu món Trung Quốc cho bố.','回家以后，爸爸看见我们买的茶，很高兴。|Về đến nhà, bố thấy trà chúng tôi mua, rất vui.'],
'BD100':['晚上我看书的时候，咪咪喜欢坐在我的桌子上。|Buổi tối lúc tôi đọc sách, Mimi thích ngồi trên bàn của tôi.','有时候它也坐在电脑前面，看我写字。|Có lúc nó cũng ngồi trước máy tính, xem tôi viết chữ.'],
'BD101':['我先去飞机场里面买了一杯茶。|Tôi vào trong sân bay mua một cốc trà trước.','九点，飞机开了，我想：北京，我来了！|Chín giờ, máy bay cất cánh, tôi nghĩ: Bắc Kinh, tôi đến đây!'],
'BD103':['爸爸妈妈工作都很忙，可是他们每天都和我说话。|Bố mẹ đều bận công việc, nhưng ngày nào cũng trò chuyện với tôi.'],
'BD104':['我们吃了很多，一共八十块钱。|Chúng tôi ăn rất nhiều, tổng cộng tám mươi đồng.','下个星期六，我们还想去那儿。|Thứ Bảy tuần sau, chúng tôi còn muốn đến đó.'],
'BD105':['我想，明天我也要学打太极拳。|Tôi nghĩ, ngày mai tôi cũng muốn học Thái Cực quyền.'],
'BD106':['明年我想去北京看看李老师的家。|Năm sau tôi muốn đến Bắc Kinh thăm nhà thầy Lý.'],
'BD107':['新年的时候，我们还去看了朋友。|Dịp năm mới, chúng tôi còn đi thăm bạn bè.'],
}
import re
for k,v in add.items():
  blk=re.search(r'@'+k+r'\n(.*?)\nW=',t,re.S)
  pos=blk.end()-3
  t=t[:pos]+'\n'+'\n'.join(v)+t[pos:]
open('n1.txt','w').write(t)
