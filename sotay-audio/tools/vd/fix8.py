import json
d=json.load(open('vd/v8.json'))
G=[('měitiān','měi tiān'),('hěngǎnxìngqù','hěn gǎn xìngqù'),('duōshǎoqián','duōshao qián'),('tàiguì','tài guì'),('huìyì shàng','huìyì shang'),('yǎndé','yǎn de'),('yídùn','yí dùn'),('yíjià','yí jià'),('zuò wán','zuòwán'),('hànzì','Hànzì'),('yīngyǔ','Yīngyǔ')]
F={
'1401':[('diào xiǎo','tiáo xiǎo')],'1405':[('měinián','měi nián'),('hěnshǎo','hěn shǎo')],'1406':[('dàchéngshì','dà chéngshì')],
'1408':[('shǒugē','shǒu gē'),('gùshì','gùshi')],'1409':[('Zhèběn','Zhè běn')],'1410':[('Měige','Měi ge')],
'1412':[('shàng guo','shàngguo'),('yífèn','yí fèn')],'1413':[('shuāiduànle','shuāiduàn le')],
'1414':[('Duìyuán men','Duìyuánmen'),('cāochǎngshàng','cāochǎng shang')],'1416':[('Dǎdiànhuà','Dǎ diànhuà'),('hěnxiǎo','hěn xiǎo')],
'1417':[('chāoguo','chāoguò')],'1418':[('zhǎoduìxiàng','zhǎo duìxiàng')],'1419':[('yìtiān','yì tiān'),('sāndùn','sān dùn')],
'1420':[('zázhì shàng','zázhì shang'),('yìpiān','yì piān'),('dàhuì shàng','dàhuì shang'),('zhòngyàojiǎnghuà','zhòngyào jiǎnghuà')],
'1422':[('Yìbānláishuō','Yìbān lái shuō')],'1425':[('yìqǐ jiāotōngshìgù','yì qǐ jiāotōng shìgù')],
'1426':[('yìfēng','yì fēng'),('fāsòngdào','fāsòng dào'),('shǒujī shàng','shǒujī shang')],'1427':[('Zài huìyì shàng','Zài huìyì shang')],
'1430':[('hǎojǐbiàn','hǎo jǐ biàn')],'1431':[('xiāoxī','xiāoxi')],'1432':[('xìnbuxìn','xìn bu xìn')],'1433':[('búzài','bú zài')],
'1435':[('tiānqì gàn','tiānqì gān')],'1436':[('Fànqiánxǐshǒu','Fàn qián xǐ shǒu')],'1437':[('huángěi','huán gěi')],
'1439':[],'1440':[('Zhèwèi','Zhè wèi'),('xiàge yuè','xià ge yuè'),('jǐwèi','jǐ wèi')],'1441':[('bāolǐ','bāo li')],
'1442':[('yìmíng','yì míng')],'1443':[('fèishíjiān','fèi shíjiān'),('Sònghuò fèi','Sònghuòfèi'),('jiàgé lǐ','jiàgé li')],
'1445':[('guǎngzhōu','Guǎngzhōu')],'1446':[('yìsuǒ','yì suǒ'),('rènwùfēnpèi','rènwù fēnpèi'),('měige','měi ge')],
'1447':[('fēnzǔtǎolùn','fēnzǔ tǎolùn'),('měizǔ wǔge','měi zǔ wǔ ge')],'1448':[('búdà','bú dà')],'1449':[('Zuòshēngyì','Zuò shēngyi')],
'1452':[('liǎngbēi','liǎng bēi'),('bùlǐmào','bù lǐmào')],'1454':[('Guonián','Guò nián'),('ménshàng','mén shang')],
'1455':[('méiqù','méi qù')],'1456':[('yìmíng','yì míng')],'1457':[('fùqián','fù qián')],'1458':[('shìyóu','shì yóu')],
'1459':[('liǎngfèn','liǎng fèn'),('yíyè','yí yè')],'1460':[('zǒngbǐ','zǒng bǐ')],'1461':[('hěnqióng','hěn qióng'),('fù qǐlái','fù qilai')],
'1462':[('jīchǔ shàng','jīchǔ shang')],'1463':[('gǎizào chéng','gǎizàochéng')],'1464':[('méishénme','méi shénme')],
'1465':[('liùdiǎn','liù diǎn'),('Wǒmen de gǎnshíjiān','Wǒmen děi gǎn shíjiān')],'1466':[('bādiǎn','bā diǎn')],
'1467':[('huí jiāba','huí jiā ba'),('wǒmen de gǎnjǐn','wǒmen děi gǎnjǐn')],'1468':[('jìnqù','jìnqu')],'1469':[('zhèyàngdehuà','zhèyàng de huà')],
'1471':[('gǎnqíng shàng','gǎnqíng shang')],'1474':[('gāosùxíngshǐ','gāosù xíngshǐ'),('gāosù shàng','gāosù shang')],
'1475':[('gāosùgōnglù shàng','gāosù gōnglù shang'),('bùdǔchē','bù dǔchē')],'1477':[('zhèwèi','zhè wèi')],'1478':[('Jiàoshì lǐ','Jiàoshì li')],
'1479':[('búshì','bú shì'),('rìběn','Rìběn')],'1480':[('gerén','gèrén'),('zhǐshì','zhǐ shì')],'1481':[('liaojiě','liǎojiě'),('gexìng','gèxìng')],
'1482':[('qǐngdào','qǐng dào')],'1483':[('xiǎngqù shìjiègèdì','xiǎng qù shìjiè gèdì')],'1484':[('jiùyào','jiù yào'),('xīnniánkuàilè','xīnnián kuàilè')],
'1485':[('Gōngyuán lǐ','Gōngyuán li')],'1486':[('Xiàkèhòu','Xiàkè hòu')],'1491':[('zhǐyòng','zhǐ yòng'),('méigōngfu','méi gōngfu')],
'1495':[('Kǎoshìchéngjì','Kǎoshì chéngjì')],'1496':[('gōnggòngchǎngsuǒ','gōnggòng chǎngsuǒ')],'1498':[('yīngguó','Yīngguó')],
'1500':[('fèigōngfu','fèi gōngfu')],'1501':[('huílái','huílai')],'1502':[('liǎngkuǎn','liǎng kuǎn'),('shèzhì lǐ','shèzhì li')],
'1504':[('liǎngqiānmíng','liǎngqiān míng')],'1506':[('gǔjiànzhù','gǔ jiànzhù')],'1507':[('biànbiéfāngxiàng','biànbié fāngxiàng')],
'1513':[('Hěnduō','Hěn duō'),('guǎngchǎng shàng guānkànbiǎoyǎn','guǎngchǎng shang guānkàn biǎoyǎn')],'1514':[('hěnjiù','hěn jiù')],
'1515':[('kàn táishàng','kàntái shang')],'1516':[('hěnyán','hěn yán')],'1518':[('jìnlái','jìnlai')],'1520':[('Guǎngbō lǐ','Guǎngbō li')],
'1523':[('Qǐngyòng','Qǐng yòng'),('xiězuòwén','xiě zuòwén')],'1524':[('zuìdà','zuì dà')],
'1525':[('guóqìngjié','Guóqìngjié'),('shíyuè yīrì','shí yuè yī rì')],'1526':[('Tiānqìyùbào','Tiānqì yùbào'),('dìyīyìnxiàng','dì-yī yìnxiàng'),('méicuò','méi cuò')],
'1528':[('guochéng','guòchéng')],'1529':[('xiàohuà','xiàohua'),('hāhādàxiào','hāhā dà xiào'),('duìle','duì le')],'1531':[('shuō chūlái','shuō chulai')],
'1532':[('kǎolǜyíxià','kǎolǜ yíxià')],'1534':[('Nàjiā diànlǐ','Nà jiā diàn li'),('héshàng','héshang')],'1536':[('tiāochūlái','tiāo chulai')],
'1537':[('bú cuò','búcuò')],'1538':[('Liǎngjiā','Liǎng jiā')],'1539':[('jiějuéwèntí','jiějué wèntí')],'1541':[('yìbēi','yì bēi')],
'1544':[('dàxuébìyè','dàxué bìyè')],'1545':[('hùliánwǎng shàng','hùliánwǎng shang')],'1546':[('hùxiāngbāngzhù','hùxiāng bāngzhù'),('hùxiānglǐjiě','hùxiāng lǐjiě')],
'1547':[('zhù zhe','zhùzhe'),('huárén','Huárén'),('huárén','Huárén')],'1548':[('chūlái','chūlai')],'1549':[('húshàng','hú shang')],
'1552':[('shǒushàng','shǒu shang'),('dài zhe','dàizhe')],'1553':[('xiàxīngqī','xià xīngqī'),('yícì','yí cì'),('huánbǎo dài','huánbǎodài')],
'1555':[('gōngyuán lǐ','gōngyuán li'),('Jiérì lǐ','Jiérì li')],'1557':[('shínián','shí nián'),('nàjiā','nà jiā')],
'1558':[('tiáoyú','tiáo yú'),('jǐtiān','jǐ tiān'),('zuòbuwán','zuò bu wán')],'1559':[('zuòzài','zuò zài')],'1561':[('tóngshì men','tóngshìmen')],
'1564':[('jīběnshàng','jīběnshang'),('jīběnshàng','jīběnshang')],'1565':[('bútàihǎo','bú tài hǎo')],
'1567':[('Yǎnyuán men','Yǎnyuánmen'),('hǎojíle','hǎo jí le'),('měijíle','měi jí le')],'1570':[('kuàiyòuzhǔn','kuài yòu zhǔn')],
'1571':[('měicì','měi cì'),('jìlùxiàlái','jìlù xialai'),('měihǎoshíguāng','měihǎo shíguāng')],'1572':[('jīngyànfēngfù','jīngyàn fēngfù')],
'1574':[('lǐmiàn','lǐmian'),('yìzhāng','yì zhāng')],'1575':[('yòngdào','yòng dào')],'1577':[('jiāgōng chūlái','jiāgōng chulai')],
'1578':[('bùduō','bù duō'),('wǒmen de jiākuàisùdù','wǒmen děi jiākuài sùdù')],'1579':[('bùhǎo','bù hǎo'),('jiāqiángduànliàn','jiāqiáng duànliàn')],
'1580':[('fángjiān lǐ','fángjiān li'),('xīnjiājù','xīn jiājù')],'1581':[('děng zhe','děngzhe')],'1582':[('xīnánbù','xīnán bù')],
'1583':[('jiàgébǐ','jiàgé bǐ'),('jiàgé shàngyǒu','jiàgé shang yǒu')],'1586':[('Tiānshàng','Tiān shang')],'1589':[('Yùdàokùnnán','Yùdào kùnnán')],
'1590':[('gōngyuán lǐ','gōngyuán li')],'1591':[('shòubùliao','shòu bu liǎo'),('shuō dehuà','shuō de huà'),('bùgǎnxiāngxìn','bù gǎn xiāngxìn')],
'1592':[('héshàng','hé shang')],'1597':[('bànge','bàn ge'),('yīqiānwàn','yìqiān wàn')],'1599':[('Jiāofèi chùzài yīlóu','Jiāofèichù zài yī lóu')],
}
for k,v in d.items():
    if k=='_H':continue
    for i in (2,4):
        for a,b in G: v[i]=v[i].replace(a,b)
    for a,b in F.get(k,[]):
        hit=False
        for i in (2,4):
            if a in v[i]: v[i]=v[i].replace(a,b,1); hit=True; break
        if not hit: print('MISS',k,a)
json.dump(d,open('vd/v8.json','w'),ensure_ascii=False,indent=0)
import re
for k,v in d.items():
    if k=='_H':continue
    for i in (2,4):
        for w in re.findall(r"[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü']{11,}",v[i]): print('LONGSYL',k,w)
        if re.search(r'\b(lǐ|shàng)\b',v[i]): print('CHK',k,v[i])
