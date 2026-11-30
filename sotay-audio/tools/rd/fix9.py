import json,re
d=json.load(open('b9.txt.json'))
R=[('guohòu','guòhòu'),('yuèláiyuè','yuè lái yuè'),('tōngguo','tōngguò'),('dàchéngshì','dà chéngshì'),('liǎngsānge','liǎng-sān ge'),
('bìngbù shǎojiàn','bìng bù shǎojiàn'),('láishuō','lái shuō'),('yìzhǒng','yì zhǒng'),('yídàbǐ','yí dà bǐ'),('quánshìjiè','quán shìjiè'),
('wǎngshàng','wǎngshang'),('jǐnjíqíngkuàng','jǐnjí qíngkuàng'),('bàngōngshì lǐ','bàngōngshì li'),('jùzàiyìqǐ','jù zài yìqǐ'),
('Gèngràngrén','Gèng ràng rén'),('jìshì','jì shì'),('háiyào','hái yào'),('xiāoxī','xiāoxi'),('yìtiān','yì tiān'),
('xìnggéwàixiàng','xìnggé wàixiàng'),('hēkāfēi','hē kāfēi'),('zàijiā','zài jiā'),('Kànbujiàn','Kàn bu jiàn'),('kāi zhe','kāizhe'),
('Shìshíshàng','Shìshí shang'),('jǐtiān','jǐ tiān'),('nǎzhǒng','nǎ zhǒng'),('líbùkāi','lí bu kāi'),
('shìjiè shàng','shìjiè shang'),('sānqiānduōnián','sānqiān duō nián'),("gǔ'āijí",'gǔ Āijí'),('xiàngxíngwénzì','xiàngxíng wénzì'),
('gǔbābǐlún','gǔ Bābǐlún'),('xiēxíngwénzì','xiēxíng wénzì'),('hàn yuè cí','Hàn-Yuè cí'),('hànzì','Hànzì'),('yányòngzhìjīn','yányòng zhìjīn'),
('shāngdài','Shāngdài'),('shòugǔ shàng','shòugǔ shang'),('huà chūlái','huà chulai'),('Zhèlèi','Zhè lèi'),('kànqǐlái','kàn qilai'),
('yìfúfú','yì fúfú'),('gèngshì','gèng shì'),('yuǎnyuǎnbúgòu','yuǎnyuǎn bú gòu'),('fàngzài yìqǐ','fàng zài yìqǐ'),('biànshì','biàn shì'),
('dàdàzēngjiā','dàdà zēngjiā'),('sìzhǒng','sì zhǒng'),('liǎng bùfèn','liǎng bùfen'),('Jùtǒngjì','Jù tǒngjì'),('bǎifēnzhībāshí','bǎi fēn zhī bāshí'),
('qīngtóngqì shàng','qīngtóngqì shang'),('Qínshǐhuáng','Qín Shǐhuáng'),('liùguó','liù guó'),('bùyì de','bùyī de'),('hàndài','Hàndài'),
('fāzhǎnshǐ shàng','fāzhǎnshǐ shang'),('yídà','yí dà'),('hànmò','Hàn mò'),('tángdài','Tángdài'),('Èrshíshìjì wǔshíniándài','Èrshí shìjì wǔshí niándài'),
('Búguo','Bùguò'),('táiwān','Táiwān'),('xiānggǎng','Xiānggǎng'),('lìshǐ shàng','lìshǐ shang'),('bǎoliú zhe','bǎoliúzhe'),('dúyīn shàng','dúyīn shang'),
('Liaojiě','Liǎojiě'),('liaojiě','liǎojiě'),('guochéng','guòchéng'),('cáng zhe','cángzhe'),
('zhěngge','zhěnggè'),('duōge','duō ge'),('yíbù zhìnéngshǒujī wèi lì','yí bù zhìnéng shǒujī wéi lì'),('mǒuge','mǒu ge'),
('huánhuánxiāngkòu','huánhuán xiāngkòu'),('yìtiáo','yì tiáo'),('chángchángde','chángcháng de'),('zhěngtiáo','zhěng tiáo'),('hǎojǐbèi','hǎo jǐ bèi'),
('Zhèchǎng','Zhè chǎng'),('guofèn','guòfèn'),('dīchéngběn','dī chéngběn'),('hěndà','hěn dà'),('yìjiā','yì jiā'),('hézuòhuǒbàn','hézuò huǒbàn'),
('Háiyǒu','Hái yǒu'),('qiāndào','qiān dào'),('tàiduō','tài duō'),('tàishǎo','tài shǎo'),('duàn huò','duànhuò'),('kǎoyàn zhe','kǎoyànzhe'),
('Jìnniánlái','Jìn nián lái'),('réngōngzhìnéng','réngōng zhìnéng'),('shìchǎngxūqiú','shìchǎng xūqiú'),('zàishǒu jīshàng','zài shǒujī shang'),
('zhòngyàoyìhuán','zhòngyào yì huán'),('shānshuǐxiānglián','shānshuǐ xiānglián'),('Jìnxiēnián','Jìn xiē nián'),('sānxīng','Sānxīng'),
('fùshìkāng','Fùshìkāng'),('kuàguóqǐyè','kuàguó qǐyè'),('jìshùshuǐpíng','jìshù shuǐpíng'),('jīchǔshèshī','jīchǔ shèshī'),
('wúxíngzīchǎn','wúxíng zīchǎn'),('zhìliàng shàng','zhìliàng shang'),('hěnduō','hěn duō'),('yíjiàn báisèT xù','yí jiàn báisè T xù'),
('yìnshàng','yìn shang'),('zhīmíngpǐnpái','zhīmíng pǐnpái'),('shìyīnwèi','shì yīnwèi'),('shēnghuótàidù','shēnghuó tàidù'),
('chǎnpǐnzhìliàng','chǎnpǐn zhìliàng'),('zàiduō','zài duō'),('zhǐshì','zhǐ shì'),('kōngzhōnglóugé','kōngzhōng lóugé'),('gexìng','gèxìng'),
('cáinéng','cái néng'),('shòuhòufúwù','shòuhòu fúwù'),('jīngjiǔbùshuāi','jīngjiǔ bù shuāi'),('zhèngshì','zhèng shì'),('jǐdàirén','jǐ dài rén'),
('pǐnpáixíngxiàng','pǐnpái xíngxiàng'),('jǐshínián','jǐshí nián'),('tuīxièzérèn','tuīxiè zérèn'),('fùmiànxīnwén','fùmiàn xīnwén'),
('zhǐwèi','zhǐ wèi'),('dàbùfèn','dà bùfen'),('pǐnpái fāng','pǐnpáifāng'),('guīgēndàodǐ','guīgēn dàodǐ'),
('hǎiguānjiǎnchá','hǎiguān jiǎnchá'),('jiāndūguǎnlǐ','jiāndū guǎnlǐ'),('zhǔyàozhízé','zhǔyào zhízé'),('shífēnguānxīn','shífēn guānxīn'),
('shífēnzhòngyào','shífēn zhòngyào'),('jiùshì','jiù shì'),('shōu fāhuòrén','shōu-fāhuòrén'),('hétóng','hétong'),('fúhétiáojiàn','fúhé tiáojiàn'),
('yōuhuìguānshuì','yōuhuì guānshuì'),('tián cuò','tiáncuò'),('shíjìshàng','shíjì shang'),('rèndìng wèi','rèndìng wéi'),('xiāngdāngyánzhòng','xiāngdāng yánzhòng'),
('zhōngyuè biānjìng','Zhōng-Yuè biānjìng'),('zhōngyuè liǎngguó','Zhōng-Yuè liǎng guó'),('tígāoxiàolǜ','tígāo xiàolǜ'),('diànzihuà','diànzǐhuà'),
('yìliǎngtiān','yì-liǎng tiān'),('zhōngxiǎoqǐyè','zhōngxiǎo qǐyè'),('cóngyèrényuán','cóngyè rényuán'),('yíwèi','yí wèi'),
('yǐ shùjù wèi','yǐ shùjù wéi'),('wèi zhǔyào zàitǐ','wéi zhǔyào zàitǐ'),('xìnxīwǎngluò','xìnxī wǎngluò'),('yíxìliè','yí xìliè'),('Rúguǒshuō','Rúguǒ shuō'),
('diànzishāngwù','diànzǐ shāngwù'),('yún jìsuàn','yúnjìsuàn'),('shèntòudào','shèntòu dào'),('zúbùchūhù','zú bù chū hù'),('yínhángyèwù','yínháng yèwù'),
('wù liánwǎng','wùliánwǎng'),('zhōngjiānhuánjié','zhōngjiān huánjié'),('shēngchǎnzǒngzhí zhōngsuǒ','shēngchǎn zǒngzhí zhōng suǒ'),('chāoguo','chāoguò'),
('sānfēnzhīyī','sān fēn zhī yī'),('fāzhǎnZhōngguójiā','fāzhǎnzhōng guójiā'),('Yìfāngmiàn','Yì fāngmiàn'),('yìtái','yì tái'),('yǒngxiànchū','yǒngxiàn chū'),
('yìpī','yì pī'),('zēngzhǎngsùdù','zēngzhǎng sùdù'),('dōngnányà','Dōngnányà'),('mínglièqiánmáo','míngliè qiánmáo'),('Lìngyìfāngmiàn','Lìng yì fāngmiàn'),
('héxīnjìshù','héxīn jìshù'),('yíngtóugǎnshàng','yíngtóu gǎnshàng'),('jídàijiějué','jídài jiějué'),('gerényǐnsī','gèrén yǐnsī'),('gerén','gèrén'),
('yìbǐ','yì bǐ'),('mǎimai','mǎimài'),('méngshòusǔnshī','méngshòu sǔnshī'),('shèhuìzhìxù','shèhuì zhìxù'),('Chéngxiāngzhījiān','Chéngxiāng zhījiān'),
('sǎo mǎ','sǎomǎ'),('débudào','dé bu dào'),('yíng zhě tōng chī','yíngzhě tōngchī'),('mǒuzhǒngchéngdù shàng','mǒu zhǒng chéngdù shang'),
('shēngcúnkōngjiān','shēngcún kōngjiān'),('《 tōngyòng shùjùbǎohù tiáolì》','《Tōngyòng Shùjù Bǎohù Tiáolì》'),('Yǔcǐtóngshí','Yǔ cǐ tóngshí'),
('fǎlǜfǎguī','fǎlǜ fǎguī'),('Guīgēnjiédǐ','Guīgēn jiédǐ'),('guānjiànzàiyú','guānjiàn zàiyú'),('zhèzhǒng','zhè zhǒng')]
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
P=[('Tōngguo','Tōngguò'),('jīngguo','jīngguò'),('yí dàn','yídàn'),('yíbù shǒujī','yí bù shǒujī'),('fādáguójiā','fādá guójiā'),
("Shùjù'ānquán",'Shùjù ānquán'),("shùjù'ānquán",'shùjù ānquán'),('zhìnéngshǒujī','zhìnéng shǒujī'),('shǒuzúwúcuò','shǒuzú wúcuò'),('yícì wēijī','yí cì wēijī')]
for k,o in d.items():
  for i,p in enumerate(o['py']):
    for a,b in P: p=p.replace(a,b)
    if k=='BD77': p=p.replace('zhǐ shì','zhǐshì')
    o['py'][i]=p
print('unused:',[a for a,b in R if a not in used])
json.dump(d,open('b9.txt.json','w'),ensure_ascii=False,indent=1)
json.dump({k:['\n'.join(o['han']),'\n'.join(o['py']),'\n'.join(o['vi']),o['w']] for k,o in d.items()},open('b9.json','w'),ensure_ascii=False)
