import json,re
d=json.load(open('b11.txt.json'))
R=[('Zhè yí gàiniàn','Zhè yī gàiniàn'),('Zhè yí shìjiàn','Zhè yī shìjiàn'),('èrshíshìjì','èrshí shìjì'),('jīngguo jǐshínián','jīngguò jǐshí nián'),('shìwèi','shìwéi'),('jiùshì','jiù shì'),
('huánjìngbǎohù','huánjìng bǎohù'),('císhànjīgòu','císhàn jīgòu'),('yícì yòu yícì','yí cì yòu yí cì'),('zhèzhǒng','zhè zhǒng'),('Zhèzhǒng','Zhè zhǒng'),('jiàngdīchéngběn','jiàngdī chéngběn'),
('pǐnpáixíngxiàng','pǐnpái xíngxiàng'),('huǐyúyídàn','huǐ yú yídàn'),('cáiwùbàobiǎo','cáiwù bàobiǎo'),('háiyào','hái yào'),('niánqīngyídài','niánqīng yí dài'),('yìjiā','yì jiā'),
('bìngbù júxiànyú','bìng bù júxiàn yú'),('shēngchǎngōngyì','shēngchǎn gōngyì'),('néngyuánxiāohào','néngyuán xiāohào'),('wèi lì','wéi lì'),('hétóng','hétong'),('jìbǎozhèng','jì bǎozhèng'),
('gèngjù','gèng jù'),('gebié','gèbié'),('biǎomiàn shàng','biǎomiàn shang'),('shíjìshàng','shíjì shang'),('fūyǎnliaoshì','fūyǎn liǎoshì'),('piāo lǜ','piǎolǜ'),('kǒuhào shàng','kǒuhào shang'),
('Shìshízhèngmíng','Shìshí zhèngmíng'),('zhōngxiǎoqǐyè','zhōngxiǎo qǐyè'),('xiǎoshì zuòqǐ','xiǎoshì zuò qǐ'),('chǎnpǐnzhìliàng','chǎnpǐn zhìliàng'),('hézuòhuǒbàn','hézuò huǒbàn'),
('Yǔcǐtóngshí','Yǔ cǐ tóngshí'),('fǎlǜfǎguī','fǎlǜ fǎguī'),('shāngyèjiàzhí','shāngyè jiàzhí'),('jiéhé qǐlái','jiéhé qilai'),('cáinéng','cái néng'),
('shìchǎngjìngzhēng zhōngháng wěn zhìyuǎn','shìchǎng jìngzhēng zhōng xíng wěn zhì yuǎn'),
('yíchuánjíbìng','yíchuán jíbìng'),('yíchuánwùzhì','yíchuán wùzhì'),('xiūgǎiwénzhāng','xiūgǎi wénzhāng'),('Jìnniánlái','Jìn nián lái'),('xīnyídài','xīn yí dài'),('shìjiègèdì','shìjiè gèdì'),
('shíyànshì lǐ','shíyànshì li'),('pǔjí kāilái','pǔjí kailai'),('Kēxuéjiā men','Kēxuéjiāmen'),('bùfèn','bùfen'),('línchuángshìyàn','línchuáng shìyàn'),('lìngréngǔwǔ','lìng rén gǔwǔ'),
('xiāoxī','xiāoxi'),('shìguǎnyīngr',"shìguǎn yīng'ér"),('yīngr',"yīng'ér"),('gé zhe yìtiáo','gézhe yì tiáo'),('yìzhǒng','yì zhǒng'),('lìngréndānyōu','lìng rén dānyōu'),('bù zhǐshì','bù zhǐ shì'),
('yídài yòu yídàirén','yí dài yòu yí dài rén'),('xiānghùzuòyòng','xiānghù zuòyòng'),('zhīzhīshènshǎo','zhī zhī shèn shǎo'),('nányǐyùliào','nányǐ yùliào'),('kējìjìnbù','kējì jìnbù'),
('guānjiànzàiyú','guānjiàn zàiyú'),('lìshǐ shàng','lìshǐ shang'),('qìguānyízhí','qìguān yízhí'),('tōngguo','tōngguò'),('zàofúrénlèi','zàofú rénlèi'),('fùdāndéqǐ','fùdān de qǐ'),
('chángcǐyǐwǎng','cháng cǐ yǐ wǎng'),('pínfùchājù','pínfù chājù'),('xiāoxi yìchū','xiāoxi yì chū'),('mùdi','mùdì'),('Yóucǐkějiàn','Yóucǐ kějiàn'),('kēxuéyánjiū','kēxué yánjiū'),
('bùyīng','bù yīng'),('liaojiě','liǎojiě'),('zhuīqiújìnbù','zhuīqiú jìnbù'),
('guójìmàoyì','guójì màoyì'),('tōnghuòpéngzhàng','tōnghuò péngzhàng'),('guójìshōuzhī','guójì shōuzhī'),('duōzhǒng','duō zhǒng'),('yíge','yí ge'),('yìbǐ','yì bǐ'),
('chūkǒuchǎnpǐn','chūkǒu chǎnpǐn'),('jìnkǒuchéngběn','jìnkǒu chéngběn'),('měiguó','Měiguó'),('yífèn','yí fèn'),('yībǎiwànměiyuán','yìbǎi wàn měiyuán'),('sānge','sān ge'),
('zàicǐqījiān','zài cǐ qījiān'),('bǎifēnzhīsān','bǎi fēn zhī sān'),('shǎoshōu','shǎo shōu'),('Fǎnguolái','Fǎnguòlái'),('zuìpà','zuì pà'),('gèngduō','gèng duō'),('jīnrónggōngjù','jīnróng gōngjù'),
('mǒu yìtiān','mǒu yì tiān'),('cuòguo','cuòguò'),('rénmínbì','Rénmínbì'),('chéngdù shàng','chéngdù shang'),('zhōngyuè màoyìguīmó búduànkuòdà','Zhōng-Yuè màoyì guīmó búduàn kuòdà'),
('yuèláiyuè','yuè lái yuè'),('Zhídezhùyì','Zhíde zhùyì'),('bìngbùděngyú','bìng bù děngyú'),('dàzhǎngdàdiē','dà zhǎng dà diē'),('tàiduō','tài duō'),('jīngyànfēngfù','jīngyàn fēngfù'),
('guǎnlǐzhìdù','guǎnlǐ zhìdù'),('chōngfènlìyòng','chōngfèn lìyòng'),('zīxúnfúwù','zīxún fúwù'),('cáiwùguǎnlǐ','cáiwù guǎnlǐ'),('fùzáduōbiàn','fùzá duōbiàn'),('zhànwěnjiǎogēn','zhànwěn jiǎogēn'),
('dìtiě lǐ','dìtiě li'),('háiyǒu de','hái yǒu de'),('zhàn zhe','zhànzhe'),('Yǒu yícì','Yǒu yí cì'),('yíwèi','yí wèi'),('zhàn qǐlái','zhàn qilai'),('Wǒjiā','Wǒ jiā'),('wǒjiā','wǒ jiā'),
('shíjǐgōnglǐ','shí jǐ gōnglǐ'),('cóngnàyǐhòu','cóng nà yǐhòu'),('zuòdìtiě','zuò dìtiě'),('hěnjǐ','hěn jǐ'),('sìshífēnzhōng','sìshí fēnzhōng'),('néngdào','néng dào'),('zhǎobudào','zhǎo bu dào'),
('dìtiě shàng','dìtiě shang'),
('Gōngzuòrényuán','Gōngzuò rényuán'),('dàishàng','dài shang'),('xiāngzi lǐ yǒuméiyǒu','xiāngzi li yǒu méiyǒu'),('chōngdiàn bǎo','chōngdiànbǎo'),('xiǎobāo lǐ','xiǎobāo li'),('zhǐnéng','zhǐ néng'),
('suíshēndài','suíshēn dài'),('tàihǎole','tài hǎo le'),('Shíyīdiǎnbàn','Shíyī diǎn bàn'),('èrshífēnzhōng','èrshí fēnzhōng'),("shí'èrhào","shí'èr hào"),('guo le ānjiǎn','guòle ānjiǎn'),('Zhùnín lǚtúyúkuài','Zhù nín lǚtú yúkuài'),
('zhēngyuèchūyī','zhēngyuè chūyī'),('yīyuèdǐ','yīyuè dǐ'),('zhèshíhòu','zhè shíhou'),('quánjiārén','quánjiā rén'),('Běifāng rén','Běifāngrén'),('chījiǎozi','chī jiǎozi'),('niányèfàn lǐ','niányèfàn li'),
('niánniányǒuyú','nián nián yǒu yú'),('Chīwánfàn','Chīwán fàn'),('diànshìjiémù','diànshì jiémù'),('děng zhe','děngzhe'),('dìyītiān','dì-yī tiān'),('chuān shàng','chuānshang'),('qīnqīpéngyǒu','qīnqi péngyou'),
('Háizi men','Háizimen'),('Hóngbāo lǐ','Hóngbāo li'),('hěnduō','hěn duō'),('dàibiǎo zhe','dàibiǎozhe'),('guonián','guònián'),('búguo','búguò')]
used=set()
for k,o in d.items():
  for i,p in enumerate(o['py']):
    for a,b in R:
      if a in p: p=p.replace(a,b); used.add(a)
    p=re.sub(r'(\d+) Nián',r'\1 nián',p)
    p=re.sub(r'([^\W\d_])(\d)',r'\1 \2',p); p=re.sub(r'(\d)([^\W\d_])',r'\1 \2',p)
    out='';q=0
    for j,c in enumerate(p):
      if c=='"':
        if q==0:
          if out and out[-1] not in ' (': out+=' '
          out+=c
        else:
          out+=c
          if j+1<len(p) and p[j+1] not in ' ,.;:?!)"': out+=' '
          elif j+1<len(p) and p[j+1]=='"': out+=' '
        q^=1
      else: out+=c
    out=out.replace(',"',', "').replace(', ,',',')
    o['py'][i]=out
P=[('duō zhǒngduōyàng','duōzhǒng-duōyàng'),('shēngyù wèi mùdì','shēngyù wéi mùdì'),('búbì yí wèi','búbì yíwèi'),('ér yìngcóng','ér yīng cóng')]
for k,o in d.items():
  for i,p in enumerate(o['py']):
    for a,b in P: p=p.replace(a,b)
    o['py'][i]=p
print('unused:',[a for a,b in R if a not in used])
json.dump(d,open('b11.txt.json','w'),ensure_ascii=False,indent=1)
json.dump({k:['\n'.join(o['han']),'\n'.join(o['py']),'\n'.join(o['vi']),o['w']] for k,o in d.items()},open('b11.json','w'),ensure_ascii=False)
