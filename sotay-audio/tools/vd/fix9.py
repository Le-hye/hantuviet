import json,re
d=json.load(open('vd/v9.json'))
G=[('hēyìbēi','hē yì bēi'),('Zhèbǐ','Zhè bǐ'),('Zhècì','Zhè cì'),('zhècì','zhè cì'),('yìběn','yì běn'),('Zhèběn','Zhè běn'),('Zhèjiā','Zhè jiā'),('zhèjiā','zhè jiā'),('Nàjiā','Nà jiā'),('Zhèshuāng','Zhè shuāng'),('Zhèjiàn','Zhè jiàn'),('zhèjiàn','zhè jiàn'),('Zhètiáo','Zhè tiáo'),('zhètiáo','zhè tiáo'),('Zhèzhǒng','Zhè zhǒng'),('Zhèlèi','Zhè lèi'),('zhèlèi','zhè lèi'),('Zhèbù','Zhè bù'),('zhèbù','zhè bù'),('Nàwèi','Nà wèi'),
('hěnduō','hěn duō'),('hěnkuài','hěn kuài'),('hěnmáng','hěn máng'),('hěnměi','hěn měi'),('hěnjìng','hěn jìng'),('hěnjiǔ','hěn jiǔ'),('hěnjǐn','hěn jǐn'),('hěnluàn','hěn luàn'),('hěnbáo','hěn báo'),('zhēnměi','zhēn měi'),
('yìtiáo','yì tiáo'),('yìbēi','yì bēi'),('yìkuǎn','yì kuǎn'),('yìchū','yì chū'),('yìzhāng','yì zhāng'),('yíbiàn','yí biàn'),('yícì','yí cì'),('yítàng','yí tàng'),('yìqiú','yì qiú'),
('shínián','shí nián'),('bànnián','bàn nián'),('qītiān','qī tiān'),('sāntiān','sān tiān'),('liǎngfēn','liǎng fēn'),('liǎngjiā','liǎng jiā'),('shíge','shí ge'),('hǎojǐge','hǎojǐ ge'),('wǔshíliùge','wǔshíliù ge'),
('gùshì','gùshi'),('xiāoxī','xiāoxi'),('yīngyǔ','Yīngyǔ'),('fǎguó','Fǎguó'),('liánhéguó','Liánhéguó'),('lǐmiàn','lǐmian'),('qiánmiàn','qiánmian'),('zǎodiǎnr','zǎo diǎnr'),('yuèláiyuè','yuè lái yuè'),('kànqǐlái','kàn qilai'),('kànshàngqù','kàn shangqu'),('dǎdiànhuà','dǎ diànhuà'),('xiǎngmǎi','xiǎng mǎi'),('xiǎngqù','xiǎng qù'),('lǎotàitài','lǎotàitai'),('Lǎotàitài','Lǎotàitai'),('lǎotour','lǎotóur'),
('hélǐ','hé li'),('Yèlǐ','Yèli'),('jìjié lǐ','jìjié li'),('gùshi lǐ','gùshi li'),('Gōngyuán lǐ','Gōngyuán li'),('gōngyuán lǐ','gōngyuán li'),('Diànyǐng lǐ','Diànyǐng li'),('fángjiān lǐ','fángjiān li'),('xuědì lǐ','xuědì li'),('shuǐguǒ lǐ','shuǐguǒ li'),
('lìshǐ shàng','lìshǐ shang'),('Shìjiè shàng','Shìjiè shang'),('shēnshàng','shēn shang'),('Biǎomiàn shàng','Biǎomiàn shang'),('mùtou shàng','mùtou shang'),('huìshàng','huì shang'),('tiānshàngfēi xiàlái','tiān shang fēi xialai')]
F={
'1603':[('wǎngshàngjiāoyì','wǎngshàng jiāoyì')],'1606':[('Qiúmí men','Qiúmímen')],'1609':[('jiéyuēyòngdiàn','jiéyuē yòng diàn')],'1610':[('jiéhé qǐlái','jiéhé qilai')],
'1612':[('jiēshí','jiēshi'),('jiēshí','jiēshi'),('gezi','gèzi')],'1613':[('huíqù','huíqu')],'1614':[('běnshì','běnshi')],'1615':[('zhǐyòng sānfēnzhōng','zhǐ yòng sān fēnzhōng')],
'1616':[('Yī qiānkè jīnhé yī qiānkè','Yì qiānkè jīn hé yì qiānkè'),('dài zhe yì tiáo jīnxiàngliàn','dàizhe yì tiáo jīn xiàngliàn')],'1617':[('dìyīkuài','dì-yī kuài')],
'1618':[('sānfēnzhīyì','sān fēn zhī yī')],'1619':[('bùjǐnjǐn','bù jǐnjǐn')],'1620':[('Wǒhuì','Wǒ huì')],'1621':[('tàijǐn','tài jǐn')],'1622':[('Jǐnjíqíngkuàng','Jǐnjí qíngkuàng')],
'1624':[('biànhuàhěndà','biànhuà hěn dà')],'1626':[('liaojiě','liǎojiě')],'1627':[('xīnjìnzhǎn','xīn jìnzhǎn')],'1630':[('bùshǎo','bù shǎo')],'1632':[('jīngyíngbúshàn','jīngyíng bú shàn')],
'1635':[('jiàn guo','jiànguo')],'1638':[('tàiyang xiàzǒu','tàiyáng xià zǒu')],'1640':[('jiù le shànglái','jiù le shanglai'),('yǒurén','yǒu rén')],'1641':[('Jīngguo','Jīngguò')],
'1643':[('xiàzhōu','xià zhōu')],'1644':[('shuō shuo','shuōshuo')],'1650':[('xiàjuéxīn','xià juéxīn'),('xiàdìngjuéxīn','xiàdìng juéxīn'),('liú zhǎng','liú cháng')],
'1652':[('hēchá','hē chá'),('hēkāfēi','hē kāfēi')],'1654':[('liùdiǎn','liù diǎn')],'1656':[('kāiyèdiǎnlǐ','kāiyè diǎnlǐ')],'1659':[('Shàngcì','Shàng cì')],
'1661':[('Xiàndàikējì','Xiàndài kējì')],'1663':[('hēshuǐ','hē shuǐ')],'1664':[('kèfúkùnnán','kèfú kùnnán'),('dìyīcì shàngtái chànggē','dì-yī cì shàngtái chàng gē')],
'1665':[('piānwénzhāng','piān wénzhāng')],'1668':[('guānshàng','guānshang')],'1669':[('dé gǎnshíjiān','děi gǎn shíjiān')],'1670':[('xiàyǔ','xià yǔ')],
'1673':[('shānshàng','shān shang')],'1674':[('Yùdàokùnnán','Yùdào kùnnán')],'1675':[('làngfèishíjiān','làngfèi shíjiān'),('kànshū','kàn shū'),('zhè shàngmiàn','zhè shàngmian'),('làngfèishíjiān','làngfèi shíjiān')],
'1677':[('gerén','gèrén')],'1679':[('chángyǒu','cháng yǒu'),('háizi men','háizimen')],'1680':[('hǎoxiāoxi','hǎo xiāoxi'),('xiàohuà','xiàohua')],'1683':[('rèdàidìqū','rèdài dìqū')],
'1691':[('Tāyòng lìtuī kāilemén','Tā yònglì tuīkāi le mén')],'1693':[('guolái','guòlai')],'1696':[('zhàn qǐlái','zhàn qilai'),('diànhuàxiǎng','diànhuà xiǎng'),('pǎo guòqù','pǎo guoqu')],
'1699':[('liánhé qǐlái','liánhé qilai'),('liánhékāifā','liánhé kāifā')],'1700':[('Búshì','Bú shì')],'1702':[('xǐliǎn','xǐ liǎn')],'1705':[('Shàngbànchǎng','Shàng bànchǎng')],
'1706':[('háiyào','hái yào')],'1707':[('lìngyìfāngmiàn','lìng yì fāngmiàn'),('lìngyìfāngmiàn','lìng yì fāngmiàn'),('chéngběngāo','chéngběn gāo'),('zuìhǎo','zuì hǎo')],
'1709':[('chūlái','chulai')],'1710':[('shǒugē','shǒu gē'),('shuō dehuà dōu lùxiàlái','shuō de huà dōu lù xialai')],'1711':[('Àn xià','Ànxià')],
'1712':[('gōngjiāolùxiàn jīngguo wǒjiā','gōngjiāo lùxiàn jīngguò wǒ jiā')],'1716':[('wūlǐ luànchéng yìguōzhōu','wū li luàn chéng yì guō zhōu')],
'1717':[('zàijìshùshàng','zài jìshù shang')],'1718':[('guoyìbúqù','guòyìbuqù')],'1719':[('Cǎodìshàng yǒu jǐpǐmǎ','Cǎodì shang yǒu jǐ pǐ mǎ')],'1721':[('xiàngzuǒzhuǎn','xiàng zuǒ zhuǎn')],
'1722':[('chī fàn','chīfàn'),('chūmáobìng','chū máobìng')],'1723':[('chī wán','chīwán')],'1724':[('méitǐbàodào','méitǐ bàodào'),('Méitǐbàodào','Méitǐ bàodào')],'1725':[('jì le xiàlái','jì le xialai')],
'1727':[('yǒuhǎoxiāngchǔ','yǒuhǎo xiāngchǔ')],'1729':[('yìliú','yīliú')],'1730':[('měishùkè shàngxué huàhuà ér','měishùkè shang xué huà huàr')],'1731':[('yī wànměiyuán','yí wàn Měiyuán')],
'1732':[('zúqiúmí','zúqiú mí')],'1733':[('bùgǎn','bù gǎn')],'1735':[('mínjiānzǔzhī','mínjiān zǔzhī'),('Mínjiāngùshi','Mínjiān gùshi')],'1738':[('hǎoduō','hǎo duō')],'1739':[('Měige','Měi ge')],
'1740':[('mǒu běnshū shàng','mǒu běn shū shang'),('Mǒutiān','Mǒu tiān'),('nánguodì','nánguò de')],'1741':[('Mǔqīnjié','Mǔqīn Jié')],'1742':[('zhaohuǒ','zháohuǒ')],'1743':[('Tōngguo','Tōngguò')],
'1744':[('zhīzhōng yóuyǒng zuìhǎo','zhī zhōng yóuyǒng zuì hǎo')],'1746':[('yībǎimǐ','yìbǎi mǐ')],'1747':[('shìcóng','shì cóng')],'1750':[('xiàoyuánnèi','xiàoyuán nèi')],'1752':[('shuō chūlái','shuō chulai')],
'1753':[('jǐdiǎn','jǐ diǎn')],'1756':[('yìshǒu bāshí niándài de lǎogē','yì shǒu bāshí niándài de lǎo gē')],'1757':[('huángěi','huán gěi'),('jīnniánniándǐ','jīnnián niándǐ')],
'1760':[('tóuniú','tóu niú'),('zuò wán','zuòwán')],'1770':[('tā dehuà shì zhēnshìjiǎ','tā de huà shì zhēn shì jiǎ')],'1772':[('huìqù','huì qù')],'1774':[('gǎnxiènín','gǎnxiè nín')],
'1777':[('Xiāngjiāopí','Xiāngjiāo pí')],'1779':[('hēpíjiǔ','hē píjiǔ')],'1781':[('xīnshū','xīn shū')],'1783':[('lòuchūlái','lòu chulai')],'1786':[('zhìnéngshǒujī','zhìnéng shǒujī')],
'1787':[('Shàngqī','Shàng qī'),('zhèqī wǒmen láijiǎng','zhè qī wǒmen lái jiǎng'),('měige yuè chū yìqī','měi ge yuè chū yì qī')],'1788':[('ná qí','náqí'),('Xuésheng men','Xuéshengmen')],
'1790':[('zǎojiù','zǎo jiù')],'1791':[('búzài','bú zài')],'1793':[('qiānwànbié','qiānwàn bié')],'1794':[('sìshífēnzhōng','sìshí fēnzhōng'),('shuō dehuà qiánhòumáodùn','shuō de huà qiánhòu máodùn')],
'1762':[('Gùshì lǐ','Gùshi li')],'1768':[('shòuhuānyíng','shòu huānyíng')],'1797':[('Lǚkè men','Lǚkèmen')],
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
json.dump(d,open('vd/v9.json','w'),ensure_ascii=False,indent=0)
for k,v in d.items():
    if k=='_H':continue
    for i in (2,4):
        for w in re.findall(r"[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü'-]{11,}",v[i]): print('LONGSYL',k,w)
        if re.search(r'\b(lǐ|shàng|qǐlái|chūlái|xiàlái|guòqù)\b',v[i]): print('CHK',k,v[i])
