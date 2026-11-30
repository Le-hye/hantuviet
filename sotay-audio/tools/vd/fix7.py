import json
d=json.load(open('vd/v7.json'))
G=[('Bùhǎoyìsī','Bù hǎoyìsi'),('huíjiā','huí jiā'),('dǎdiànhuà','dǎ diànhuà'),('hěnduō','hěn duō'),('hěndà','hěn dà'),('hěnkuài','hěn kuài'),('hěnjiǔ','hěn jiǔ'),('hěnhòu','hěn hòu'),('hěnguì','hěn guì'),('hěntián','hěn tián'),
('Zhèjiā','Zhè jiā'),('zhèjiā','zhè jiā'),('Zhèjiàn','Zhè jiàn'),('zhèjiàn','zhè jiàn'),('Zhèzhǒng','Zhè zhǒng'),('Zhèkuài','Zhè kuài'),('zhèkuài','zhè kuài'),('Zhèbù','Zhè bù'),('zhèbù','zhè bù'),('Zhècì','Zhè cì'),('zhècì','zhè cì'),('Zhètiáo','Zhè tiáo'),('zhètiáo','zhè tiáo'),('Zhèshuāng','Zhè shuāng'),('zhèfèn','zhè fèn'),('Zhèlèi','Zhè lèi'),('běnshū','běn shū'),('piānwénzhāng','piān wénzhāng'),('Wǒjiā','Wǒ jiā'),
('yíwèi','yí wèi'),('yìtái','yì tái'),('yìzhōu','yì zhōu'),('yíliàngchē','yí liàng chē'),('sānge','sān ge'),('yíge','yí ge'),('sìshíge','sìshí ge'),('shíge','shí ge'),('liǎngtiān','liǎng tiān'),('liǎngnián','liǎng nián'),('èrshínián','èrshí nián'),('yìtiáo','yì tiáo'),('yìkē','yì kē'),('yìzhī','yì zhī'),('yìbǎ','yì bǎ'),('yízuò','yí zuò'),('yíbù','yí bù'),('yìjiā','yì jiā'),('xiàzhōu','xià zhōu'),
('Háizi men','Háizimen'),('háizi men','háizimen'),('yīngxióng men','yīngxióngmen'),('Zuòqǔjiā men','Zuòqǔjiāmen'),
('yīngwén','Yīngwén'),('fǎwén','Fǎwén'),('fǎguó','Fǎguó'),('měiguódàshǐguǎn','Měiguó dàshǐguǎn'),('měiguó','Měiguó'),('hánguó','Hánguó'),
('tōngguo','tōngguò'),('Jīngguo','Jīngguò'),('zhaojí','zháojí'),('dàfū','dàifu'),('zhǐ māo','zhī māo'),('bèixuǎnwèi','bèi xuǎn wéi'),('Yòuryuán','Yòu\'éryuán'),('chēngwéi"','chēngwéi "'),('huózìdiǎn','huó zìdiǎn'),('Zhèshíhòu','Zhè shíhou'),('zhèshíhòu','zhè shíhou'),('zǒuguo','zǒuguò'),('běnshì','běnshi'),('yàoyòng','yào yòng'),('diànziyóujiàn','diànzǐ yóujiàn'),('dǎtīng','dǎting'),('zàijiā','zài jiā')]
F={
'1202':[('láide','lái de')],'1203':[('diànhuàxiǎng','diànhuà xiǎng'),('xià qǐ le dàyǔ','xiàqǐ le dà yǔ')],'1205':[('búduì','bú duì')],
'1207':[('yíqièzhèngcháng','yíqiè zhèngcháng')],'1209':[('wánquánzhèngquè','wánquán zhèngquè')],'1212':[('shuǐguǒ lǐ','shuǐguǒ li')],
'1213':[('Tàiwǎn le','Tài wǎn le')],'1215':[('Zhōngguó rén','Zhōngguórén'),('zhǐ shàng','zhǐ shang')],'1216':[('cháng guo','chángguo')],
'1219':[('Běnshì','Běn shì')],'1222':[('běnzi shàng','běnzi shang')],'1226':[('zhèzhōu','zhè zhōu')],
'1228':[('shízhōunián','shí zhōunián'),('wǔzhōunián','wǔ zhōunián')],'1229':[('huílái le','huílai le')],
'1233':[('shūbāo lǐ le','shūbāo li le'),('xīnzhuāng','xīn zhuāng')],'1238':[('huìyì shàng','huìyì shang')],
'1240':[('xiào zhe','xiàozhe')],'1241':[('yìyǎn','yì yǎn')],'1244':[('gerén','gèrén')],'1245':[('rènzhēnfùzé','rènzhēn fùzé')],
'1246':[('zhāngkāizuǐ','zhāngkāi zuǐ')],'1250':[('hēibǎn shàng','hēibǎn shang'),('xiě wán le','xiěwán le')],'1251':[('méishénme','méi shénme')],
'1254':[('shuōdàozuòdào','shuōdào zuòdào')],'1256':[('xiānqù','xiān qù')],'1259':[('diànnǎo shàng','diànnǎo shang')],
'1262':[('dàbùfèn','dà bùfen'),('qúnzi shàng','qúnzi shang')],'1265':[('tóngyí ge','tóng yí ge')],'1266':[('tàizhòng','tài zhòng')],
'1268':[('fàngzài','fàng zài')],'1271':[('jìnqù','jìnqu')],'1275':[('lǎofángzi','lǎo fángzi'),('bǎoliú zhe','bǎoliúzhe')],
'1276':[('yīliáobǎoxiǎn','yīliáo bǎoxiǎn'),('xìshàng','jìshang')],'1278':[('kànbào','kàn bào')],'1279':[('jiǔyuè yīrì','jiǔ yuè yī rì')],
'1280':[('Diànshì lǐ','Diànshì li'),('gǎnrénshìjì','gǎnrén shìjì')],'1283':[('dàshù','dà shù')],'1284':[('Diànyǐng lǐ','Diànyǐng li'),('qí zǒu le','qízǒu le')],
'1285':[('Jīntiāntiānqì','Jīntiān tiānqì'),('náchū qù shàishài','ná chuqu shàishai')],'1286':[('xiǎngqù','xiǎng qù'),('méiqù','méi qù')],
'1287':[('jiějuéwèntí','jiějué wèntí')],'1290':[('Bānlǐ','Bān li'),('yìbǐ yī','yī bǐ yī'),('yìbǐ èrshí','yī bǐ èrshí')],'1292':[('Nǔlìxuéxí','Nǔlì xuéxí')],
'1293':[('jiùxíngle','jiù xíng le')],'1294':[('biànhuàhěn dà','biànhuà hěn dà')],'1295':[('biànwèi','biànwéi'),('língdù','líng dù')],
'1296':[('xīyǐn rén','xīyǐnrén')],'1299':[('biǎogé shàng','biǎogé shang'),('jiào wǒ','jiāo wǒ')],'1300':[('Biǎomiàn shàng','Biǎomiàn shang')],
'1301':[('Tā dehuà','Tā de huà'),('huìshàng','huì shang')],'1302':[('yùndònghuì shàng','yùndònghuì shang'),('zàigōngzuòzhōng','zài gōngzuò zhōng')],
'1304':[('yìbān rén','yìbānrén')],'1306':[('měitiānwǎnshàng bādiǎn','měi tiān wǎnshang bā diǎn')],'1308':[('duōshǎoqián','duōshao qián'),('bǔ hǎo le','bǔhǎo le')],
'1309':[('shuō dehuà','shuō de huà'),('duōhēshuǐ','duō hē shuǐ')],'1310':[('bù\'ān qǐlái','bù\'ān qilai')],'1312':[('Yǒushíhou','Yǒu shíhou')],
'1314':[('yǒucuò','yǒu cuò')],'1315':[('huángěi','hái gěi')],'1317':[('liùmǐ','liù mǐ')],
'1318':[('Wǎngqiánzǒu liǎngbù','Wǎng qián zǒu liǎng bù'),('yí bù yibù','yí bù yí bù'),('biézháojí','bié zháojí')],'1319':[('bú cuò','búcuò')],
'1321':[('yàolái','yào lái'),('wàijiāobùzhǎng','wàijiāo bùzhǎng')],'1322':[('yīnyuècáinéng','yīnyuè cáinéng'),('Měige','Měi ge')],
'1323':[('cǎiqǔxíngdòng','cǎiqǔ xíngdòng')],'1325':[('xiǎngmǎi yì tái cǎisèdǎyìnjī','xiǎng mǎi yì tái cǎisè dǎyìnjī')],
'1326':[('qùguo yícì','qùguo yí cì'),('gōngzuò guo','gōngzuòguo')],'1328':[('wǔbǎiduōge','wǔbǎi duō ge')],
'1329':[('gōnggòngchǎnghé','gōnggòng chǎnghé'),('yàoshuō bùtóng dehuà','yào shuō bùtóng de huà')],'1330':[('gōnggòngchǎngsuǒ','gōnggòng chǎngsuǒ')],
'1332':[('pǎoguolái','pǎo guolai'),('cháonán','cháo nán')],'1333':[('Biéchǎo','Bié chǎo')],'1339':[('gòngtóngnǔlì','gòngtóng nǔlì')],
'1340':[('gōngzuò shàng','gōngzuò shang')],'1341':[('yījiǔjiǔlíngnián','yī jiǔ jiǔ líng nián')],'1342':[('liú zhe','liúzhe'),('kànqǐlái','kàn qilai')],
'1343':[('sānfēnzhīyì','sān fēn zhī yī')],'1346':[('chéngshì lǐ','chéngshì li')],'1347':[('chéngdù shàng','chéngdù shang')],'1349':[('fángjiān lǐ','fángjiān li')],
'1350':[('èryuè chū','èr yuè chū')],'1351':[('liaojiě','liǎojiě'),('xiàgeyuè','xià ge yuè')],'1353':[('Dàniánchūyī','Dànián chūyī'),('yéyenǎinai','yéye nǎinai')],
'1356':[('háiyǒu','hái yǒu')],'1357':[('chuángěi','chuán gěi')],'1358':[('wǎngshàng','wǎng shang')],'1359':[('qiāoménshēng','qiāo mén shēng')],
'1360':[('pángǔ kāitiānpìdì','Pángǔ kāitiān pìdì')],'1362':[('dàxuébìyè','dàxué bìyè')],'1365':[('cóngláiméi gēn tā shuō guohuà','cónglái méi gēn tā shuōguo huà')],
'1366':[('xué guo','xuéguo')],'1368':[('xiǎo cūnlǐ','xiǎo cūn li')],'1369':[('shùjùkù lǐ','shùjùkù li')],'1372':[('yībǎi','yìbǎi')],
'1373':[('shìjièjìlù','shìjiè jìlù')],'1374':[('dǎtingyíxià','dǎting yíxià'),('huílái','huílai')],'1376':[('bādiǎn','bā diǎn')],'1378':[('bànxiǎoshí','bàn xiǎoshí')],
'1379':[('Niánqīngyídài','Niánqīng yí dài')],'1384':[('jiāzhù zài sānhào lóu','jiā zhù zài sān hào lóu')],'1386':[('tèsècài','tèsè cài')],
'1388':[('shíbāwèi','shíbā wèi')],'1390':[('xiāndú yíbiàn','xiān dú yí biàn')],'1392':[('qùbuqù','qù bu qù')],
'1393':[('hěngǎnxìngqù','hěn gǎn xìngqù'),('rèdàidìqū','rèdài dìqū')],'1394':[('yìfēnzhōng','yì fēnzhōng')],'1395':[('pǎodào shàng','pǎodào shang')],
'1396':[('zhuōzi dǐxià','zhuōzi dǐxia'),('Shùdǐxià','Shù dǐxia')],'1334':[('xiǎoshì','xiǎo shì')],
}
for k,v in d.items():
    if k=='_H': continue
    for i in (2,4):
        for a,b in G: v[i]=v[i].replace(a,b)
for k,rs in F.items():
    for a,b in rs:
        hit=False
        for i in (2,4):
            if a in d[k][i]: d[k][i]=d[k][i].replace(a,b); hit=True
        if not hit: print('MISS',k,a)
json.dump(d,open('vd/v7.json','w'),ensure_ascii=False,indent=0)
# lượt soát 2
F2={'1287':[('běnlǐng cáinéng','běnlǐng cái néng')],'1361':[('chuàngxīn cáinéng','chuàngxīn cái néng')],'1335':[('yíjiàn','yí jiàn')],
'1378':[('huílái','huílai')],'1312':[('duōcì','duō cì')],'1394':[('zuìgāo','zuì gāo')],'1220':[('shìzhōngxīn','shì zhōngxīn')],'1328':[('qìchēchǎng','qìchē chǎng')]}
for k,rs in F2.items():
    for a,b in rs:
        hit=False
        for i in (2,4):
            if a in d[k][i]: d[k][i]=d[k][i].replace(a,b); hit=True
        if not hit: print('MISS2',k,a)
json.dump(d,open('vd/v7.json','w'),ensure_ascii=False,indent=0)
