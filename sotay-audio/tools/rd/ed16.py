import re
t=open('b16.txt').read()
def rep(a,b):
    global t
    assert t.count(a)==1,a
    t=t.replace(a,b)
def drop(prefix):
    global t
    m=re.search(r'^'+re.escape(prefix)+r'[^\n]*\n',t,re.M); assert m,prefix; t=t[:m.start()]+t[m.end():]
# BD19
drop('以后下雨的时候')
rep('回家以后，我吃了药，睡了一个下午，现在觉得舒服多了。|Về nhà, tôi uống thuốc, ngủ cả buổi chiều, bây giờ thấy dễ chịu hơn nhiều.','吃了药，睡了一个下午，我觉得舒服多了。|Uống thuốc và ngủ cả buổi chiều, tôi thấy dễ chịu hơn nhiều.')
rep('我问医生要不要打针，医生说不用打针，吃点儿药就行。|Tôi hỏi bác sĩ có cần tiêm không, bác sĩ nói không cần tiêm, uống chút thuốc là được.','我问要不要打针，医生说不用，吃点儿药就行。|Tôi hỏi có cần tiêm không, bác sĩ nói không cần, uống chút thuốc là được.')
rep('嗓子也很疼，所以我去了医院。|Sáng nay tôi bắt đầu ho, cổ họng cũng rất đau, nên tôi đã đi bệnh viện.','嗓子也很疼，就去了医院。|Sáng nay tôi bắt đầu ho, cổ họng cũng rất đau, nên đã đi bệnh viện.')
# BD25
drop('那家面馆的面很好吃')
rep('我们先去电影院旁边的面馆','我们先去旁边的面馆')
rep('这个电影真的很好看，女孩的故事让我想起了我的大学生活。|Bộ phim này thật sự rất hay, câu chuyện của cô gái khiến tôi nhớ lại thời đại học của mình.','电影真的很好看，让我想起了我的大学生活。|Bộ phim thật sự rất hay, khiến tôi nhớ lại thời đại học của mình.')
rep('今天下午，我的朋友小林问我晚上有没有空。|Chiều nay, bạn tôi là Tiểu Lâm','今天下午，朋友小林问我晚上有没有空。|Chiều nay, bạn tôi là Tiểu Lâm')
rep('看完电影，已经快十点了，我们高高兴兴地回家了。|Xem phim xong đã gần mười giờ, chúng tôi vui vẻ về nhà.','看完电影，我们高高兴兴地回家了。|Xem phim xong, chúng tôi vui vẻ về nhà.')
# BD32
drop('同事说，下次还想来')
drop('十分钟以后，菜就来了。')
rep('饭馆里有茶、果汁，还有啤酒，我们要了两杯绿茶。|Quán có trà, nước hoa quả và cả bia,','喝的有茶、果汁和啤酒，我们要了两杯绿茶。|Đồ uống có trà, nước hoa quả và bia,')
rep('饺子也很不错。|Cá om hồng thiêu rất ngon, sủi cảo cũng rất khá.','饺子也不错。|Cá om hồng thiêu rất ngon, sủi cảo cũng khá.')
rep('今天中午，我和同事去公司旁边的一家饭馆吃饭。|Trưa nay, tôi và đồng nghiệp đến một quán ăn cạnh công ty ăn cơm.','中午，我和同事去公司旁边的饭馆吃饭。|Buổi trưa, tôi và đồng nghiệp đến quán ăn cạnh công ty ăn cơm.')
# BD34
drop('回到家，妈妈说这件衣服很好看。')
rep('我想，朋友看到我穿这件衣服，一定也会喜欢。|Tôi nghĩ bạn tôi thấy tôi mặc chiếc áo này chắc chắn cũng sẽ thích.','我想，朋友们一定也会喜欢。|Tôi nghĩ các bạn chắc chắn cũng sẽ thích.')
rep('下个星期我要去参加朋友的生日晚会，所以今天我去商店买衣服。','下个星期我要参加朋友的生日晚会，所以今天去商店买衣服。')
rep('这件衣服很漂亮，可是要两百块','衣服很漂亮，可是要两百块')
rep('我用手机付了钱，非常方便。|Tôi trả tiền bằng điện thoại, rất tiện.','我用手机付了钱。|Tôi trả tiền bằng điện thoại.')
rep('付钱|trả tiền; 方便|tiện lợi','付钱|trả tiền; 漂亮|đẹp')
# BD52
drop('十分钟以后，我真的到了火车站。')
# BD53
drop('医生给他看了病')
rep('他已经吃了药，想休息一下就好，可是我觉得他应该去医院看看。|Cậu ấy đã uống thuốc, nghĩ nghỉ một chút là khỏi, nhưng','他已经吃了药，可是我觉得他应该去医院看看。|Cậu ấy đã uống thuốc rồi, nhưng')
rep('药|thuốc; 休息|nghỉ ngơi; 应该','药|thuốc; 应该')
rep('重要|quan trọng; 感冒|cảm cúm; 严重|nghiêm trọng','重要|quan trọng; 打电话|gọi điện thoại')
# BD55
drop('听力也不容易。')
rep('这样就不容易忘了。','这样就不容易忘。')
rep('所以我每天都练习一个小时。','所以我每天练习một'.replace('một','一个小时。'))
# BD08
drop('工作人员问我箱子里有没有充电宝。')
# BD87
drop('王经理说，他听说')
rep('关照|chiếu cố, giúp đỡ; 质量|chất lượng; ','关照|chiếu cố, giúp đỡ; ')
# BD93
drop('阮女士希望公司以后能加强包装')
drop('按照正常的流程')
drop('原来，损坏的大部分是茶杯')
rep('补发|gửi bù; 流程|quy trình; ','补发|gửi bù; ')
open('b16.txt','w').write(t)
