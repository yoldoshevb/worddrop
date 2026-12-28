"""6-dars: Present Continuous. Eski do'sti Emil qo'ng'iroq qilyapti. python3 tools/dars/d06.py → /tmp/dars/d06/"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from lines import build
# n hikoyachi, h yigit, e Emil. Matni bo'sh satrlar — doskada aytiladigan gaplar
L = [("c1", "n", "The phone is ringing.", "The phone [is] ring[ing].", "Telefon jiringlayapti."),
 ("h1", "h", "Hello, Emil!", "Hello, Emil!", "Alo, Emil!"),
 ("d1", "e", "Hello, my friend. What are you doing?", "Hello, my friend. What [are] you do[ing]?", "Salom, do'stim. Nima qilyapsan?"),
 ("h2", "h", "I am working.", "I [am] work[ing].", "Ishlayapman."),
 ("b1", "n", "I am working.", "", ""), ("b2", "n", "She is working.", "", ""), ("b3", "n", "They are working.", "", ""),
 ("q1", "n", "Emil is talking.", "Emil [is] talk[ing].", "Emil gapiryapti."),
 ("n1", "n", "Emil is taking two cups.", "Emil is [taking] two cups.", "Emil ikkita piyola olyapti."),
 ("d2", "e", "I am making tea.", "I am [making] tea.", "Choy tayyorlayapman."),
 ("d3", "e", "Now I am sitting by the window.", "Now I am [sitting] by the window.", "Endi deraza yonida o'tiribman."),
 ("m1", "n", "Make. Making.", "", ""), ("m2", "n", "Take. Taking.", "", ""), ("m3", "n", "Sit. Sitting.", "", ""), ("m4", "n", "Run. Running.", "", ""),
 # savol
 ("d4", "e", "Are you listening?", "[Are] you listen[ing]?", "Eshityapsanmi?"), ("h4", "h", "Yes, I am.", "Yes, I [am].", "Ha."),
 ("d5", "e", "Is it raining there?", "[Is] it rain[ing] there?", "U yerda yomg'ir yog'yaptimi?"), ("h5", "h", "No, it isn't.", "No, it [isn't].", "Yo'q."),
 ("i1", "n", "Are you listening?", "", ""), ("i2", "n", "Yes, I am.", "", ""), ("i3", "n", "No, I'm not.", "", ""),
 # inkor
 ("d6", "e", "Are you resting?", "[Are] you rest[ing]?", "Dam olyapsanmi?"), ("h6", "h", "No. I am not resting.", "No. I [am] [not] rest[ing].", "Yo'q. Dam olmayapman."),
 ("j1", "n", "I am not resting.", "", ""), ("j2", "n", "He isn't resting.", "", ""), ("j3", "n", "They aren't resting.", "", ""),
 # savol so'zi
 ("d7", "e", "Where are you going?", "[Where] [are] you go[ing]?", "Qayerga ketyapsan?"), ("h7", "h", "Up the hill.", "Up the hill.", "Tepalikka."),
 ("d8", "e", "Who is waiting for you there?", "[Who] [is] wait[ing] for you there?", "U yerda seni kim kutyapti?"), ("h8", "h", "Nobody.", "Nobody.", "Hech kim."),
 ("w1", "n", "What are you doing?", "", ""), ("w2", "n", "Where is she going?", "", ""), ("w3", "n", "Why are they running?", "", ""),
 # har kuni va hozir
 ("d9", "e", "You work every day.", "You [work] every day.", "Sen har kuni ishlaysan."), ("h9", "h", "Yes. And I am working now.", "Yes. And I [am~working] now.", "Ha. Hozir ham ishlayapman."),
 ("e1", "n", "He works every day.", "", ""), ("e2", "n", "He is working now.", "", ""), ("q2", "n", "Listen! Emil is singing.", "Listen! Emil [is~singing].", "Eshiting! Emil kuylayapti."),
 # holat fe'llari
 ("d10", "e", "I know. You need time.", "I [know]. You [need] time.", "Bilaman. Senga vaqt kerak."),
 ("k1", "n", "I know.", "", ""), ("k2", "n", "I want tea.", "", ""), ("k3", "n", "I need time.", "", ""),
 # o'zgarish
 ("n2", "n", "The tea is getting cold.", "The tea is [getting] cold.", "Choy soviyapti."),
 ("g1", "n", "It is getting cold.", "", ""), ("g2", "n", "It is getting dark.", "", ""), ("g3", "n", "My English is getting better.", "", ""),
 # reja
 ("h10", "h", "I am coming tomorrow.", "I [am] com[ing] [tomorrow].", "Ertaga boraman."), ("d11", "e", "Yes. Tomorrow.", "Yes. Tomorrow.", "Ha. Ertaga."),
 ("p1", "n", "I am coming tomorrow.", "", ""), ("p2", "n", "We are meeting at six.", "", ""), ("p3", "n", "She is flying on Friday.", "", ""),
 # yakun
 ("n3", "n", "Look! The stone is rolling down.", "[Look]! The stone [is] roll[ing] down.", "Qarang! Tosh pastga dumalayapti."),
 ("n4", "n", "He isn't looking back. He is running.", "He [isn't] look[ing] back. He [is] runn[ing].", "U orqasiga qaramayapti. U yuguryapti."),
 ("d12", "e", "Who is knocking?", "Who [is] knock[ing]?", "Kim taqillatyapti?"),
 ("d13", "e", "What are you doing here?", "What [are] you do[ing] here?", "Bu yerda nima qilyapsan?"), ("h13", "h", "I am drinking tea.", "I [am] drink[ing] tea.", "Choy ichyapman."),
 ("l1", "n", "Look! The bus is coming.", "", ""), ("l2", "n", "Listen! Somebody is singing.", "", ""), ("l3", "n", "It is raining now.", "", ""),
 ("q0", "n", "Your turn.", "", ""), ("q3", "n", "What is he doing?", "What [is] he doing?", "U nima qilyapti?"), ("q4", "n", "She wants some tea now.", "She [wants] some tea now.", "U hozir choy istayapti."), ("q5", "n", "The days are getting longer.", "The days are [getting] longer.", "Kunlar uzayyapti."),
 ("z1", "n", "They are drinking tea.", "They [are] drink[ing] tea.", "Ular choy ichishyapti."), ("z2", "n", "The stone is waiting.", "The stone [is] wait[ing].", "Tosh kutyapti.")]
if __name__ == "__main__": build("d06", L, {})
