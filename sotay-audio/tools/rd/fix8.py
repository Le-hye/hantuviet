import json,re
d=json.load(open('b8.txt.json'))
R=[('shèhuìjiāowǎng','shèhuì jiāowǎng'),('rén yàoliǎn','rén yào liǎn'),('háiyǒu hěnduō','hái yǒu hěn duō'),
('"gěimiànzi""diūmiànzi""àimiànzi""sǐyàomiànzi huóshòuzuì"děngdeng','"gěi miànzi" "diū miànzi" "ài miànzi" "sǐ yào miànzi huó shòuzuì" děngděng'),
('rìchángshēnghuó','rìcháng shēnghuó'),('wúchǔbúzài','wúchù bú zài'),('Qǐngkèchīfàn shí qiǎng zhe','Qǐngkè chīfàn shí qiǎngzhe'),
('kāihǎo chē','kāi hǎo chē'),('wèi de jiùshì','wèi de jiù shì'),('qīnqīpéngyǒu','qīnqi péngyou'),('Féngniánguojié huílǎojiā','Féng nián guò jié huí lǎojiā'),
('nálái','ná lái'),('zhǐshì gerén','zhǐ shì gèrén'),('liúmiànzi, jiùshì zài','liú miànzi, jiù shì zài'),('zhíjiéliaodàng','zhíjié liǎodàng'),
('zhèjiàn','zhè jiàn'),('yóuwèizhòngyào','yóuwéi zhòngyào'),('jǐnliàngbìmiǎn','jǐnliàng bìmiǎn'),('hézuòhuǒbàn','hézuò huǒbàn'),
('tánpànzhuōshàng','tánpànzhuō shang'),('guānxi dào','guānxì dào'),('yíwèi déguó','yí wèi Déguó'),('huìyì shàng','huìyì shang'),
('zhōngfāng','Zhōng fāng'),('lěngdàn le xiàlái','lěngdàn le xialai'),('Shìshíshàng','Shìshí shang'),('rìběn, hánguó','Rìběn, Hánguó'),
('yàzhōu','Yàzhōu'),('dàirénjiēwù','dàirén jiēwù'),('Búguo, guofèn','Bùguò, guòfèn'),('fùmiànyǐngxiǎng','fùmiàn yǐngxiǎng'),
('pūzhānglàngfèi','pūzhāng làngfèi'),('bùgǎn chéngrèncuòwù','bù gǎn chéngrèn cuòwù'),('jìyào','jì yào'),('dǎjiāodào','dǎ jiāodao'),
('Réngōngzhìnéng','Réngōng zhìnéng'),('réngōngzhìnéng','réngōng zhìnéng'),('xiěwénzhāng, huàtú','xiě wénzhāng, huà tú'),
('gōngchǎng lǐ','gōngchǎng li'),('bùzhīpíjuàn','bù zhī píjuàn'),('gèhánggèyè','gè háng gè yè'),('shùjùlùrù','shùjù lùrù'),
('chángjiànwèntí','chángjiàn wèntí'),('chéngqiānshàngwàn de yònghùfúwù','chéngqiān-shàngwàn de yònghù fúwù'),
('shēngchǎnxiàn shàng de dàbùfèn','shēngchǎnxiàn shang de dà bùfen'),('dàdàjiǎnshǎo','dàdà jiǎnshǎo'),('Yǔcǐtóngshí','Yǔ cǐ tóngshí'),
('búduànyǒngxiàn','búduàn yǒngxiàn'),('xùnliàn shī, tíshì cí','xùnliànshī, tíshìcí'),('wénsuǒwèiwén','wén suǒ wèi wén'),
('Jǐnguǎnrúcǐ, zhèzhǒng','Jǐnguǎn rúcǐ, zhè zhǒng'),('yǒu yìtiān','yǒu yì tiān'),('Liǎngbǎiduōnián','Liǎngbǎi duō nián'),
('gōngyègémìng','gōngyè gémìng'),('jìngzhēngduìshǒu','jìngzhēng duìshǒu'),('gèngkuài de','gèng kuài de'),('gōngzuò shàng','gōngzuò shang'),
('mǒu yìzhǒng','mǒu yì zhǒng'),('xīnjìnéng','xīn jìnéng'),('zhèchǎng','zhè chǎng'),('liaojiě','liǎojiě'),('zhíyèpéixùn','zhíyè péixùn'),
('búduàngēngxīn','búduàn gēngxīn'),('cáinéng','cái néng'),('lìyúbúbàizhīdì','lìyú bú bài zhī dì'),('láishuō','lái shuō'),
('zhènghé','Zhèng Hé'),('Zhènghé','Zhèng Hé'),('xīyáng','Xīyáng'),('xìng mǎ','xìng Mǎ'),('yúnnán','Yúnnán'),('huízú','Huízú'),
('míngchéngzǔ zhūdì','Míng Chéngzǔ Zhū Dì'),('cìxìng"zhèng"','cì xìng "Zhèng"'),('tōngguo','tōngguò'),('dìyīcì','dì-yī cì'),
('jiāngsū tàicāng de liújiāgǎng','Jiāngsū Tàicāng de Liújiāgǎng'),('jǔshìwénmíng','jǔshì wénmíng'),('liǎngbǎiduō sōu','liǎngbǎi duō sōu'),
('suíxíngrényuán','suíxíng rényuán'),('qīqiānyú','qīqiān yú'),('zuìdà de"bǎochuán"zhǎngdá sì shíduōzhàng','zuì dà de "bǎochuán" chángdá sìshí duō zhàng'),
('shìjiè shàngguīmó zuìdà de mùfānchuán','shìjiè shang guīmó zuì dà de mù fānchuán'),('Chuánshàng','Chuán shang'),('háiyǒu','hái yǒu'),('Háiyǒu','Hái yǒu'),
('qīcì','qī cì'),('dōngnányà','Dōngnányà'),('yìndùyáng','Yìndùyáng'),('fēizhōu','Fēizhōu'),('yílùshàng','yílù shang'),('Yílùshàng','Yílù shang'),
('sānshíduōge','sānshí duō ge'),('zhàn chéng','Zhànchéng'),('yuányuánbúduàn','yuányuán búduàn'),('míngcháo','Míngcháo'),('shìwèi','shìwéi'),
('yìfānfēngshùn','yì fān fēng shùn'),('kuángfēngjùlàng','kuángfēng jùlàng'),('háiyào','hái yào'),('"qiān xīng shù"','"qiānxīngshù"'),
('yícìcì','yí cìcì'),('gēlúnbù','Gēlúnbù'),('měizhōu','Měizhōu'),('ōuzhōu','Ōuzhōu'),('bǎoliú zhe','bǎoliúzhe'),
('Zhèng Hé xià Xīyáng liùbǎi','Zhèng Hé xià Xīyáng liùbǎi'),('měinián de7 yuè11 rì dìngwèi','měi nián de 7 yuè 11 rì dìngwéi'),
('"Zhōngguó hánghǎi rì"','"Zhōngguó Hánghǎi Rì"'),('rénlèiwénmíng búduànjìnbù','rénlèi wénmíng búduàn jìnbù'),
('yì zhēngkāiyǎnjīng','yì zhēngkāi yǎnjing'),('xiāoxī','xiāoxi'),('dìtiě lǐ','dìtiě li'),('dīzhetóu','dīzhe tóu'),('shuā zhe','shuāzhe'),
('qǔdéchénggōng','qǔdé chénggōng'),('hěnduō rén','hěn duō rén'),('"yùsùzébùdá"','"yù sù zé bù dá"'),('dá budào mùdi','dá bu dào mùdì'),
('zhǐgù zhe','zhǐ gùzhe'),('Mànxiàlái','Màn xialai'),('mànxiàlái','màn xialai'),('dúwán yì běnshū','dúwán yì běn shū'),
('jìngxiàxīnlái','jìng xia xīn lai'),('yícì tiān','yí cì tiān'),('sàn yíhuìrbù','sàn yíhuìr bù'),('yìxiǎngbudào','yìxiǎng bu dào'),
('wúsuǒshìshì','wúsuǒ shìshì'),('niúdùn jiùshì','Niúdùn jiù shì'),('wànyǒuyǐnlì','wànyǒu yǐnlì'),('cuòguojīhuì','cuòguò jīhuì'),
('Zhèzhǒng jiāolǜ gǎn','Zhè zhǒng jiāolǜgǎn'),('yìzhī','yì zhī'),('yìzhǒng','yì zhǒng'),('gèngshì','gèng shì'),('tíngzhìbùqián','tíngzhì bù qián'),
('quánlìyǐfù','quánlì yǐ fù'),('yífèn','yí fèn'),
('èrshíshìjì','èrshí shìjì'),('Èrshíshìjì','Èrshí shìjì'),('jiàgédīlián','jiàgé dīlián'),('zhèzhǒng','zhè zhǒng'),('yǐncáng zhe','yǐncángzhe'),
('rìyìyánzhòng','rìyì yánzhòng'),('nà jiùshì','nà jiù shì'),('Jùtǒngjì','Jù tǒngjì'),('shùbǎiwàndūn','shù bǎiwàn dūn'),
('hái yǒudeshì','hái yǒu de shì'),('jǐbǎinián','jǐ bǎi nián'),('"lājī dài"','"lājīdài"'),('tàipíngyáng lājī dài, jùgūjì','Tàipíngyáng lājīdài, jù gūjì'),
('chāoguo','chāoguò'),('yībǎi wànpíngfānggōnglǐ','yìbǎi wàn píngfāng gōnglǐ'),('shēngtàixìtǒng','shēngtài xìtǒng'),('yánzhòngpòhuài','yánzhòng pòhuài'),
('tūnxiàqù','tūn xiaqu'),('wèi lǐ','wèi li'),('jǐshígōngjīn','jǐshí gōngjīn'),('lìngréndānyōu','lìng rén dānyōu'),('wēi sùliào','wēisùliào'),
('sùliàokēlì','sùliào kēlì'),('chī jìn','chījìn'),('cānzhuōshàng','cānzhuō shang'),('cǎiqǔyǒuxiào','cǎiqǔ yǒuxiào'),('zǒngzhòngliàng','zǒng zhòngliàng'),
('xíngdòng qǐlái','xíngdòng qilai'),('"xiàn sù lìng"','"xiànsùlìng"'),('Búguo, yào cónggēnběnshàng jiějuéwèntí, hái líbùkāi měige','Bùguò, yào cóng gēnběn shang jiějué wèntí, hái lí bu kāi měi ge'),
('hēkāfēi','hē kāfēi'),('huìjù qǐlái','huìjù qilai'),('wēibùzúdào','wēi bù zú dào'),('sùliàozhìpǐn','sùliào zhìpǐn'),('shì měige','shì měi ge'),('lìsuǒnéngjí','lì suǒ néng jí'),
('Chá mǎ gǔdào','Chá-Mǎ Gǔdào'),('chá mǎ gǔdào','Chá-Mǎ Gǔdào'),('"chá mǎ hùshì"','"chá-mǎ hùshì"'),('xīnándìqū yìtiáo','xīnán dìqū yì tiáo'),
('liǎngtiáolùxiàn: yìtiáo','liǎng tiáo lùxiàn: yì tiáo'),('dàlǐ, lìjiāng děng de','Dàlǐ, Lìjiāng děng dì'),('xīzàng','Xīzàng'),
('lìng yìtiáo','lìng yì tiáo'),('sìchuān yǎ\'ān','Sìchuān Yǎ\'ān'),('sìchuān','Sìchuān'),('jīngguo','jīngguò'),('kāngdìng','Kāngdìng'),
('nípō\'ěr, yìndù děng dì, quánzhǎng shùqiāngōnglǐ','Níbó\'ěr, Yìndù děng dì, quáncháng shù qiān gōnglǐ'),('wèi zhǔyào','wéi zhǔyào'),('hēchá','hē chá'),
('zàngzú','Zàngzú'),('gāoyuán shàng','gāoyuán shang'),('Zhèzhǒng hùtōngyǒuwú','Zhè zhǒng hùtōng yǒu wú'),('tángsòng','Táng-Sòng'),('míngqīng','Míng-Qīng'),
('gǎnmǎ rén','gǎnmǎrén'),('Zhètiáo lù shāngāogǔ shēn','Zhè tiáo lù shān gāo gǔ shēn'),('zǒushàng','zǒu shàng'),('sìwǔ qiānmǐ','sì-wǔ qiān mǐ'),
('dùguo','dùguò'),('zǒuguo','zǒuguò'),('kàobèi fū','kào bēifū'),('chá bāo bèishàng shān','chábāo bēi shàng shān'),
('yí ge bèi fū','yí ge bēifū'),('yào bèi yībǎiduōjīn','yào bēi yìbǎi duō jīn'),('yíduànlù jiù de tíngxiàlái','yí duàn lù jiù děi tíng xialai'),
('chēng zhe','chēngzhe'),('zhètiáo jiānxiǎn de dào lùshang','zhè tiáo jiānxiǎn de dàolù shang'),('hànzú','Hànzú'),('nàxīzú, báizú','Nàxīzú, Báizú'),
('shēnghuóxíguàn','shēnghuó xíguàn'),('lìjiāng gǔchéng','Lìjiāng Gǔchéng'),('lìshǐwǔtái','lìshǐ wǔtái'),('xīyǐn zhe','xīyǐnzhe'),
('zìránfēngguāng','zìrán fēngguāng'),('gǎnshòu zhe nàduàn mànchángsuìyuè lǐ','gǎnshòuzhe nà duàn màncháng suìyuè li'),('Zhè yí zhuàngjǔ','Zhè yí zhuàngjǔ')]
used=set()
for k,o in d.items():
  for i,p in enumerate(o['py']):
    for a,b in R:
      if a in p: p=p.replace(a,b); used.add(a)
    p=re.sub(r'(\d+) Nián',r'\1 nián',p)
    p=re.sub(r'([^\W\d_])(\d)',r'\1 \2',p); p=re.sub(r'(\d)([^\W\d_])',r'\1 \2',p)
    # quotes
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
for a,b in R:
  if a not in used: print('MISS',a)
json.dump(d,open('b8.txt.json','w'),ensure_ascii=False)
json.dump({k:['\n'.join(o['han']),'\n'.join(o['py']),'\n'.join(o['vi']),o['w']] for k,o in d.items()},open('b8.json','w'),ensure_ascii=False)
for k,o in d.items(): assert len(o['han'])==len(o['py'])==len(o['vi'])
# bổ sung
d=json.load(open('b8.txt.json'))
R2=[('"diūmiànzi"','"diū miànzi"'),('yīnwèi cái néng chūzhòng','yīnwèi cáinéng chūzhòng'),('gōngyuán lǐ','gōngyuán li'),('kànbujiàn','kàn bu jiàn'),('Zài hěnduō lǐngyù','Zài hěn duō lǐngyù')]
for k,o in d.items():
  o['py']=[__import__('functools').reduce(lambda s,ab:s.replace(*ab),R2,p) for p in o['py']]
json.dump(d,open('b8.txt.json','w'),ensure_ascii=False)
json.dump({k:['\n'.join(o['han']),'\n'.join(o['py']),'\n'.join(o['vi']),o['w']] for k,o in d.items()},open('b8.json','w'),ensure_ascii=False)
