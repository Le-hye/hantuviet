import json,re
d=json.load(open('b10.txt.json'))
R=[('chuántǒngjiérì','chuántǒng jiérì'),('guonián','guònián'),('wéizuòzài','wéizuò zài'),('yìniándàotóu','yì nián dào tóu'),('huí yícì jiā','huí yí cì jiā'),('yíshì gǎn','yíshìgǎn'),
('qīngmíng, duānwǔ, zhōngqiū','Qīngmíng, Duānwǔ, Zhōngqiū'),('yǎnlǐ','yǎn li'),('Búguo','Búguò'),('búguo','búguò'),('jǐtiān','jǐ tiān'),('qíngrénjié, shèngdànjié','Qíngrénjié, Shèngdànjié'),
('"yáng jié"','"yángjié"'),('pǒshòuhuānyíng','pō shòu huānyíng'),('gèngshì','gèng shì'),('yíduàn','yí duàn'),('yìzhǒng','yì zhǒng'),('Duānwǔjié sàilóngzhōu','Duānwǔjié sài lóngzhōu'),
('jìtuō zhe','jìtuōzhe'),('qūyuán','Qū Yuán'),('zhōngqiūjié','Zhōngqiūjié'),('yìyì shàng','yìyì shang'),('jiā guó','jiāguó'),('lìshǐchánghé','lìshǐ chánghé'),('shīqùhuólì','shīqù huólì'),
('biǎoxiànxíngshì','biǎoxiàn xíngshì'),('"xiàn shàng bàinián"','"xiànshang bàinián"'),('zhèngshì','zhèng shì'),('tōngguo','tōngguò'),('gé zhe','gézhe'),('chénjìn shì','chénjìnshì'),
('chuān shàng hànfú','chuānshang Hànfú'),('Háiyǒu de','Hái yǒu de'),('wénhuàyíchǎn','wénhuà yíchǎn'),('wén chuàng','wénchuàng'),('jiéhé qǐlái','jiéhé qilai'),('huànfā chūxīn','huànfā chu xīn'),
('niánqīngyídài','niánqīng yí dài'),('yǒufēncùn','yǒu fēncun'),('yuèláiyuèshǎo','yuè lái yuè shǎo'),('yuèláiyuè','yuè lái yuè'),('wàng le zhōngqiū','wàngle Zhōngqiū'),('jiāli','jiā li'),
('Guīgēnjiédǐ','Guīgēn jiédǐ'),('yídàirén','yí dài rén'),('cáinéng','cái néng'),('chuánchéng xiàqù','chuánchéng xiaqu'),
('Rénkǒulǎolínghuà','Rénkǒu lǎolínghuà'),('zǒngrénkǒu','zǒng rénkǒu'),('bǎifēnzhīshí','bǎi fēn zhī shí'),('liùshíwǔsuì','liùshíwǔ suì'),('liùshísuì','liùshí suì'),('bǎifēnzhīqī','bǎi fēn zhī qī'),
('hánguó','Hánguó'),('ōuzhōu','Ōuzhōu'),('běnshìjìchū','běn shìjì chū'),('běnshìjì','běn shìjì'),('shìjiè shàng','shìjiè shang'),('zuìkuài','zuì kuài'),('rénkǒubǐlì guo gāo','rénkǒu bǐlì guò gāo'),
('yíxìliè','yí xìliè'),('shèhuìbǎozhàng','shèhuì bǎozhàng'),('chéngshòu zhe','chéngshòuzhe'),('yǎnglǎobǎoxiǎn','yǎnglǎo bǎoxiǎn'),('tuìxiūniánlíng','tuìxiū niánlíng'),('yìchuáng','yì chuáng'),
('dúshēngzinǚ','dúshēng zǐnǚ'),('sìwèi','sì wèi'),('jīngshénfùdān','jīngshén fùdān'),('búzài shēnbiān','bú zài shēnbiān'),('Lìngyìfāngmiàn','Lìng yì fāngmiàn'),('yùncáng zhe','yùncángzhe'),
('shìchǎngqiánlì','shìchǎng qiánlì'),('chéngdùjiàogāo','chéngdù jiào gāo'),('yīliáobǎojiàn','yīliáo bǎojiàn'),('zhìnéngshǒujī','zhìnéng shǒujī'),('lǎoniándàxué','lǎonián dàxué'),
('bìngbù zhǐshì','bìng bù zhǐ shì'),('zhǐshì','zhǐ shì'),('bǎoguìcáifù','bǎoguì cáifù'),('jìshùzīxún','jìshù zīxún'),('gǎngwèi shàng','gǎngwèi shang'),('fāhuīyúrè','fāhuī yúrè'),('gòngtóngnǔlì','gòngtóng nǔlì'),
('gèngduō','gèng duō'),('āndùwǎnnián','āndù wǎnnián'),('chánghuíjiā','cháng huí jiā'),('duōyìxiē','duō yìxiē'),('Yóucǐkějiàn','Yóucǐ kějiàn'),('guānjiànzàiyú','guānjiàn zàiyú'),('wèi jīyù','wéi jīyù'),
('hěndà chéngdù shàng','hěn dà chéngdù shang'),('jìnniánlái','jìn nián lái'),('Jìnniánlái','Jìn nián lái'),('wǎngluò shàng','wǎngluò shang'),('guǎngwèiliúchuán','guǎng wéi liúchuán'),('mǒuzhǒng','mǒu zhǒng'),
('zhuǎnbiàn wèi','zhuǎnbiàn wéi'),('zhǐnéng','zhǐ néng'),('zhěngtǐxiàoyì','zhěngtǐ xiàoyì'),('zhànqǐ láikàn','zhàn qilai kàn'),('zhàn qǐlái','zhàn qilai'),('diànyǐngyuàn lǐ','diànyǐngyuàn li'),
('zhàn zhe','zhànzhe'),('kàndé','kàn de'),('gènglèi','gèng lèi'),('Jiàoyùlǐngyù','Jiàoyù lǐngyù'),('yóuwèi','yóuwéi'),('Hěnduō','Hěn duō'),('yòuryuán',"yòu'éryuán"),('háiyào','hái yào'),
('Jiāzhǎng men','Jiāzhǎngmen'),('bùxué','bù xué'),('suídàliú','suí dàliú'),('Zhí chǎngshàng','Zhíchǎng shang'),('qítārén','qítā rén'),('bùhǎoyìsī','bù hǎoyìsi'),('běnkēxuélì','běnkē xuélì'),
('Jiūqígēnyuán','Jiū qí gēnyuán'),('guoyú','guòyú'),('Dānghǎo','Dāng hǎo'),("míng'éyǒuxiàn","míng'é yǒuxiàn"),('bùkěbìmiǎn','bùkě bìmiǎn'),('Měige','Měi ge'),('měige','měi ge'),('yìcháng','yì chǎng'),
('Zhídezhùyì','Zhíde zhùyì'),('bìngbùděngyú','bìng bù děngyú'),('tígāoxiàolǜ','tígāo xiàolǜ'),('zhěngge','zhěnggè'),('bùfèn','bùfen'),('guodù','guòdù'),('jiějuéwèntí','jiějué wèntí'),
('gerén','gèrén'),('jìngxiàxīnlái','jìngxià xīn lái'),('xiǎngyixiǎng','xiǎng yi xiǎng'),('yìtiáo','yì tiáo'),('dào lùshang','dàolù shang'),('sàidào shàng','sàidào shang'),
('zuìwèi','zuìwéi'),('Liǎngqiānduōnián','Liǎngqiān duō nián'),('zǒngzhǎngdù wèi liǎngwàn yīqiānduō','zǒng chángdù wéi liǎngwàn yìqiān duō'),('Zǎozài','Zǎo zài'),('chūnqiūzhànguó','Chūnqiū Zhànguó'),
('yóumùmínzú','yóumù mínzú'),('zhōngyuán','Zhōngyuán'),('Qínshǐhuáng','Qín Shǐhuáng'),('liùguó','liù guó'),('gèduàn','gè duàn'),('liánjiēqǐlái','liánjiē qilai'),('"wànlǐchángchéng"','"Wànlǐ Chángchéng"'),
('qíncháo','Qíncháo'),('méngtián','Méng Tián'),('xiōngnú','Xiōngnú'),('jiāotōngbúbiàn','jiāotōng bú biàn'),('"mèngjiāngnǚ','"Mèng Jiāngnǚ'),('xīyù','Xīyù'),('xīnjiāng','Xīnjiāng'),
('míngcháo','Míngcháo'),('liǎngbǎiduōnián','liǎngbǎi duō nián'),('míngchángchéng','Míng Chángchéng'),('liáoníng','Liáoníng'),('hǔshān','Hǔ Shān'),('gānsù','Gānsù'),('jiāyùguān','Jiāyù Guān'),
('quánzhǎng bā qiānbābǎi duōqiānmǐ','quáncháng bāqiān bābǎi duō qiānmǐ'),('bādálǐng','Bādálǐng'),('mùtiányù','Mùtiányù'),('bìngbù jǐnjǐn','bìng bù jǐnjǐn'),('yídào','yí dào'),
('fēnghuǒtái shàng','fēnghuǒtái shang'),('shìbīng men','shìbīngmen'),('shùbǎilǐ','shù bǎi lǐ'),('duī zhù','duīzhù'),('chōngfèntǐxiàn','chōngfèn tǐxiàn'),('wúfǎmíbǔ','wúfǎ míbǔ'),
('zhèngzhì shàng','zhèngzhì shang'),('qīngjūn','Qīngjūn'),('shānhǎiguān shǒu jiāng','Shānhǎi Guān shǒujiàng'),('jūnshì shàng','jūnshì shang'),('zhōnghuámínzú','Zhōnghuá mínzú'),
('《 shìjièyíchǎn mínglù》','《Shìjiè Yíchǎn Mínglù》'),('xīyǐn zhe','xīyǐnzhe'),('jiànzhùshǐ shàng','jiànzhùshǐ shang'),('níngjù zhe','níngjùzhe'),('jiùshì','jiù shì'),('zhèduàn','zhè duàn'),('qiānbǎiniánlái','qiānbǎi nián lái'),
('yí shèshìdù','yì shèshìdù'),('liángshízuòwù','liángshí zuòwù'),('fēizhōu','Fēizhōu'),('nányà','Nányà'),('shùyǐbǎiwànjì','shù yǐ bǎiwàn jì'),('hěnshǎo','hěn shǎo'),('budào liǎngmǐ','bú dào liǎng mǐ'),
('Zài jiāshàng','Zài jiā shang'),('shùshíqiānmǐ','shùshí qiānmǐ'),('duōge','duō ge'),('jǐnjízhuàngtài','jǐnjí zhuàngtài'),('yánfèn guo gāo','yánfèn guò gāo'),('guānxi dào','guānxì dào'),
('shòudàochōngjī','shòudào chōngjī'),('dīshōurù','dī shōurù'),('pínkùnrénkǒu','pínkùn rénkǒu'),('cǎiqǔyǒuxiào','cǎiqǔ yǒuxiào'),('dàlìtuīguǎng','dàlì tuīguǎng'),('nài yán','nàiyán'),
('kēyánrényuán','kēyán rényuán'),('péiyùchū','péiyù chu'),('bú cuò','búcuò'),('"yíjì dào, yíjì xiā"','"yí jì dào, yí jì xiā"'),('dàdàtígāo','dàdà tígāo'),('shuǐzīyuán','shuǐ zīyuán'),
('lìyòngxiàolǜ','lìyòng xiàolǜ'),('dà shùjù','dàshùjù'),('Cónggēnběnshàng','Cóng gēnběn shang'),("liángshí'ānquán",'liángshí ānquán'),("Liángshí'ānquán",'Liángshí ānquán'),('chángjiǔzhījì','chángjiǔ zhī jì'),
('fādáguójiā','fādá guójiā'),('fāzhǎnZhōngguójiā','fāzhǎnzhōng guójiā'),('guochéng','guòchéng'),('zhòngyàotújìng','zhòngyào tújìng'),('qìhòubiànhuà','qìhòu biànhuà'),('duān wěn','duānwěn'),
('rénlèiwénmíng','rénlèi wénmíng'),('líbùkāi','lí bu kāi'),('Yībǎiduōnián','Yìbǎi duō nián'),('qīngmò','Qīng mò'),('yánfù','Yán Fù'),('Yánfù','Yán Fù'),('yīngguó','Yīngguó'),('hèxūlí','Hèxūlí'),
('《 tiānyǎnlùn》','《Tiānyǎn Lùn》'),('shìwèi','shìwéi'),('suànbúshàng','suàn bu shàng'),('dú qǐlái','dú qilai'),('yuánwénzhōng','yuánwén zhōng'),('Měizhǒng','Měi zhǒng'),('yǔyán lǐ','yǔyán li'),
('zhǎobudào','zhǎo bu dào'),('Hànyǔ lǐ','Hànyǔ li'),('"wàngzichénglóng"','"wàngzǐ-chénglóng"'),('yìtiáolóng','yì tiáo lóng'),('hàn yuè cí','Hàn-Yuè cí'),('liǎngzhǒng','liǎng zhǒng'),
('zhōngdū','zhōng dōu'),('zhèzhǒng','zhè zhǒng'),('"bácsĩ"','"bác sĩ"'),('zhōngzhǐ de','zhōng zhǐ de'),('nàochūxiàohuà','nào chu xiàohua'),('biǎodáfāngshì','biǎodá fāngshì'),
('jīqìfānyì','jīqì fānyì'),('shǒujīruǎnjiàn','shǒujī ruǎnjiàn'),('chízǎohuì','chízǎo huì'),('réngōngzhìnéng','réngōng zhìnéng'),('shìshíshàng','shìshí shang')]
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
P=[('yīliáobǎozhàng','yīliáo bǎozhàng'),('Míngchángchéng','Míng Chángchéng'),('yì tiáolóng','yì tiáo lóng')]
for k,o in d.items():
  for i,p in enumerate(o['py']):
    for a,b in P: p=p.replace(a,b)
    o['py'][i]=p
print('unused:',[a for a,b in R if a not in used])
json.dump(d,open('b10.txt.json','w'),ensure_ascii=False,indent=1)
json.dump({k:['\n'.join(o['han']),'\n'.join(o['py']),'\n'.join(o['vi']),o['w']] for k,o in d.items()},open('b10.json','w'),ensure_ascii=False)
