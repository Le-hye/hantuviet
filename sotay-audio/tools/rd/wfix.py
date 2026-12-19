import json,sys
S='''学生=xuésheng;汉字=Hànzì;东西=dōngxi;衣服=yīfu;漂亮=piàoliang;一共=yígòng;只=zhī;先生=xiānsheng;不客气=bú kèqi;没关系=méi guānxi;有时候=yǒu shíhou;教=jiāo;一样=yíyàng;中国菜=Zhōngguó cài;小孩儿=xiǎoháir;照片=zhàopiàn;女儿=nǚ'ér;快到了=kuài dào le;爷爷=yéye;奶奶=nǎinai;热闹=rènao;窗户=chuānghu;太阳=tàiyang;差一点儿=chà yìdiǎnr;部分=bùfen;一边=yìbiān;休息=xiūxi;不好意思=bù hǎoyìsi;好处=hǎochu;清楚=qīngchu;道理=dàoli;欧洲=Ōuzhōu;做生意=zuò shēngyi;灯笼=dēnglong;耳朵=ěrduo;可爱=kě'ài;消息=xiāoxi;脏=zāng;打电话=dǎ diànhuà;公共汽车=gōnggòng qìchē;踢足球=tī zúqiú;越来越=yuè lái yuè'''
F=dict(x.split('=') for x in S.split(';'))
if len(sys.argv)>2: F.update(dict(x.split('=') for x in open(sys.argv[2]).read().strip().split(';')))
W=json.load(open(sys.argv[1])); W.update({k:v for k,v in F.items() if k in W}); json.dump(W,open(sys.argv[1],'w'),ensure_ascii=False)
