// Every word on the page that isn't a price, in English and Turkish. Prices, burgers and sizes are in data.js.
import { BURGERS, ING, POWER } from './data.js?v=9';
export let lang='en'; const subs=[];
export const onLang=f=>{ subs.push(f); f(); };
export function setLang(l){ lang=l; document.documentElement.lang=l; subs.forEach(f=>f()); }
export const w=k=>W[k][lang==='tr'?1:0];
export const pick=a=>a[lang==='tr'?1:0];
export const name=b=>lang==='tr'?b.name:(b.en||b.name);
export const ing=b=>ING[b.id][lang==='tr'?0:1];
export const power=b=>pick(POWER[b.id]);
export const size=k=>pick([['Single','Tek'],['Double','Çift'],['Triple','Üçlü']][k]);
const W={
 skip:['Skip to the menu','Menüye geç'], home:['Kenneth Burger, back to the top','Kenneth Burger, başa dön'],
 nBurgers:['Burgers','Burgerler'], nInside:['Inside','İçinde ne var'], nSize:['Size','Boy'], nMenu:['Menu','Menü'], nShop:['The shop','Dükkân'], ticket:['Ticket','Fiş'],
 beef:['g beef','g et'], beefPop:['+40 g beef','+40 g et'], beefAria:['Beef scrolled past so far','Şu ana kadar kaydırılan et'],
 h1a:['80 grams of beef.','80 gram et.'], h1b:['Zero sadness.','Sıfır hüzün.'], sub:['Six burgers, six superpowers, zero proof. Swipe to meet them.','Altı burger, altı süper güç, sıfır kanıt. Kaydır, tanış.'],
 shelf:['Burger shelf, use the left and right arrow keys','Burger rafı, sol ve sağ ok tuşlarını kullan'], hint:['drag the shelf, tap a burger to open it','rafı sürükle, açmak için burgere dokun'],
 prev:['Previous burger','Önceki burger'], next:['Next burger','Sonraki burger'], add1:['Add to my ticket','Fişime ekle'],
 powE:['Eat it and you get','Yersen kazanacağın güç'], powM:['Power','Gücü'], powT:['Side effects','Yan etkiler'], powN:['None of this has been tested. By anyone. Ever. It is a burger.','Bunların hiçbiri test edilmedi. Hiç kimse tarafından. Bu bir burger.'],
 nom:['NOM','HAM'], eat:['EAT','YE'], repeat:['REPEAT','YİNE YE'],
 facts:['What the board says.','Panoda ne yazıyor.'], factsNote:['Numbers from the menu board. Prices valid from 1 August 2026, all taxes included.','Rakamlar menü panosundan. Fiyatlar 1 Ağustos 2026\'dan itibaren geçerli, tüm vergiler dahil.'],
 rip:['RIP!','CART!'], tear:['tear here','buradan yırt'],
 scaleH:['Weigh it.','Tart bakalım.'], scaleP:['Pick a burger and a size. On the other pan sits the same burger as a Single.','Bir burger ve boy seç. Öbür kefede aynı burgerin tek köftelisi var.'], bySize:['Size','Boy'], choose:['Choose a burger','Burger seç'], beefG:['g beef','g et'],
 v0:['Dead even. <em>80 g</em> of beef for 365 TL.','Berabere. 365 TL\'ye <em>80 g</em> et.'], v1:['<em>2×</em> the beef for <em>70 TL</em> more.','<em>70 TL</em> farkla <em>2 kat</em> et.'], v2:['<em>3×</em> the beef for <em>130 TL</em> more.','<em>130 TL</em> farkla <em>3 kat</em> et.'],
 drip:['DRIP','SOS!'],
 inH:['What is in it.','İçinde ne var.'], inP:['Tap a burger to see its layers.','Katlarını görmek için bir burgere dokun.'],
 l1:['Up top','En üstte'], l2:['The beef','Köfte'], l3:['Down below','En altta'], l2p:['One patty under melted cheddar. A Double has two, a Triple has three.','Erimiş cheddarın altında tek köfte. Çiftte iki, üçlüde üç tane var.'], bun:['Bun','Ekmek'],
 boxH:['The menu.','Menü.'], boxP:['Pick a size and tap + to add. Show your ticket at the counter.','Boyu seç, eklemek için + tuşuna dokun. Fişini tezgâhta göster.'], more2:['Sides and sauces','Yanına ve soslar'], tray:['Your tray','Tepsin'], extras:['On the side','Yanına'], sauces:['Sauces, 25 TL each','Soslar, tanesi 25 TL'],
 sBeef:['Beef on the tray','Tepsideki et'], sKcal:['Calories, burgers only','Kalori, yalnızca burgerler'], sTotal:['Total','Toplam'], cta:['Show my ticket','Fişimi göster'], ctaMsg:['Nothing is ordered or paid here.','Burada sipariş veya ödeme yapılmaz.'], full:['The tray is full. Twelve is plenty.','Tepsi doldu. On iki yeter.'], empty:['Your tray is empty. Pick a burger first.','Tepsin boş. Önce bir burger seç.'],
 one:['Remove one','Bir azalt'], more:['Add one','Bir ekle'], onTray:['on your tray','tepsinde'],
 shakeE:['6 BURGERS · 0 SADNESS','6 BURGER · 0 HÜZÜN'], shakeL:['BURGERS','BURGER'], 
 shopK:['The shop · Fidanlık, Ankara','Dükkân · Fidanlık, Ankara'], shopH:['Come in.','İçeri gel.'], shopP:['This is the room. Tap a chair to see the view from it.','Salon burası. Bir sandalyeye dokun, oradan bak.'], shopQ:['Scroll to walk in, then tap a chair to see the view from it.','Kaydır, içeri gir, sonra bir sandalyeye dokun ve oradan bak.'], walk:['Keep scrolling to walk in','İçeri girmek için kaydır'], wk:['Weekdays','Hafta içi'], sat:['Saturday','Cumartesi'], peel:['Walk in','İçeri gir'], map:['Directions','Yol tarifi'],
 pull:['PULL','ÇEK'], pullS:['The shop is behind this','Dükkân bunun arkasında'], pullA:['← drag to peel','← sökmek için sürükle'], tapChair:['Tap a chair','Bir sandalyeye dokun'], chair:['Chair','Sandalye'], mine:['This one is mine','Burası benim'], isMine:['On your ticket','Fişine yazıldı'], stand:['Stand up','Ayağa kalk'], noRes:['This does not reserve the table.','Bu seçim yer ayırtmaz.'],
 slice:['SIX BURGERS · THREE HEIGHTS · ZERO SADNESS · ','ALTI BURGER · ÜÇ BOY · SIFIR HÜZÜN · '],
 fH:['Enough reading. Come eat.','Bu kadar okumak yeter. Yemeye gel.'], fP:['Ziya Gökalp Cd., Çankaya, Ankara.','Ziya Gökalp Cd., Çankaya, Ankara.'], fSite:['Site','Site'], fOpen:['Open','Açık'],
 concept:["This is a website concept. The restaurant hasn't approved it yet.",'Bu bir web sitesi önerisidir. Restoran henüz onaylamadı.'], shove:['Shove the burgers around ↑','Burgerleri it, kaysınlar ↑'],
 tkH:['Your ticket','Fişin'], tkShow:['Show this screen at the counter.','Bu ekranı tezgâhta göster.'], close:['Close','Kapat'], clear:['Clear it','Temizle'], stamp:['PICKED','SEÇİLDİ'], noChair:['No chair picked','Sandalye seçilmedi'], other:['Türkçe','English']
};
export const COLS=()=>pick([[['Six ways to go','Chili and jalapeño, truffle, smoky bbq, or goat cheese with sour cherry. Yes, cherry.'],['Three heights','Single, Double or Triple. That is 80, 160 or 240 grams of beef.'],['Sit down for it','A small room, orange chairs, burgers on a steel tray. Further down you can try the chairs.']],[['Altı farklı yol','Chili ve jalapeño, trüf, isli bbq ya da vişneli keçi peyniri. Evet, vişneli.'],['Üç boy','Tek, çift ya da üçlü. Yani 80, 160 ya da 240 gram et.'],['Oturup ye','Küçük bir salon, turuncu sandalyeler, çelik tepside burger. Aşağıda sandalyeleri deneyebilirsin.']]]);
export const LINE=()=>pick([['Burgers','you hold','with both hands'],['İki elle','tutulan','burgerler']]);
export const FACTS=()=>pick([[
 ['burger',6,'','Burgers','Chili, cheese, Texas BBQ, truffle, aioli, and goat cheese with cherry.'],['stack',240,' g','Beef in a Triple','A Double is 2× the beef for 70 TL more. A Triple is 3× for 130 TL more.'],['drop',5,'','Sauces','Srirachamayo, dijonnez, truffmayo, aioli and hot bbq, on the side.'],['fries',300,' g','Fries','That is one portion, not a typo.'],['coin',365,' TL','Any Single','All six cost the same, so your stomach can decide.'],['flame',910,' kcal','And up','That is the lightest Single. Nobody came here for salad.']],[
 ['burger',6,'','Burger','Chili, cheese, Texas BBQ, trüf, aioli ve vişneli keçi peynirli.'],['stack',240,' g','Üçlüde et','Çift, 70 TL farkla 2 kat et. Üçlü, 130 TL farkla 3 kat et.'],['drop',5,'','Sos','Srirachamayo, dijonnez, truffmayo, aioli ve hot bbq, yanında.'],['fries',300,' g','Patates','Bu tek porsiyon, yazım hatası değil.'],['coin',365,' TL','Bütün tekler','Altısı da aynı fiyat, kararı miden versin.'],['flame',910,' kcal','Ve üstü','En hafif tek bu. Kimse buraya salata için gelmedi.']]]);
const UP={chili:['Srirachamayo',['Pickled red onion, jalapeño, tomato and iceberg.','Kırmızı soğan turşusu, jalapeño, domates ve iceberg.']],cheese:['Dijonnez',['Onion, tomato and iceberg.','Soğan, domates ve iceberg.']],texas:['BBQ',['Caramelized onion, tomato and iceberg, with srirachamayo and bbq sauce.','Karamelize soğan, domates ve iceberg; srirachamayo ve bbq sosla.']],truffle:['Truffmayo',['Dried onion pieces, tomato and iceberg.','Kurutulmuş soğan parçaları, domates ve iceberg.']],aioli:['Aioli',['Onion and sweet and sour pickles under a thick aioli.','Koyu aiolinin altında soğan ve tatlı ekşi turşu.']],goat:[['Sour cherry','Vişne'],['Sour cherry jam with chili pieces, and goat cheese.','Chili biber parçalı vişne reçeli ve keçi peyniri.']]};
const DN={chili:['The bottom bun. It has one job, and that is holding on.','Alt ekmek. Tek görevi var, o da tutunmak.'],cheese:['Pickles, then the bottom bun.','Salatalık turşusu, sonra alt ekmek.'],goat:['Iceberg, then the bottom bun.','Iceberg, sonra alt ekmek.']};
export const PARTS=id=>[[w('l1'),Array.isArray(UP[id][0])?pick(UP[id][0]):UP[id][0],pick(UP[id][1])],[w('l2'),'80 g',w('l2p')],[w('l3'),w('bun'),pick(DN[id]||(id==='aioli'?DN.chili:DN.cheese))]];
export { BURGERS };
