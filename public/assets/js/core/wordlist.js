export const WORDS_AR = ['کتاب','قلم','باب','دار','سلم','نور','ماء','شمس','قمر','نجوم','ريح','مطر','ثلوج','حقل','بستان','طريق','سفرة','کتابة','قراءة','تعلم','عمل','وقت','صبر','أمل','سلام','حكمة','عدل','خير','بركة','صفاء','نقاء','حب','ود','أخوة','صديق','جيران','أهل','وطن','لغة','حرف','كلمة','جملة','نص','قصيدة','حكاية','أسئلة','إجابة','فكرة','رأي','هدف','طموح','نجاح','تقدم','إبداع','تفكير'];
export const WORDS_EN = ['apple','river','mountain','forest','ocean','cloud','stone','bridge','garden','window','letter','memory','dream','promise','journey','harvest','lantern','meadow','island','candle','feather','anchor','compass','template','picture','music','silence','thunder','winter','summer','spring','autumn','freedom','courage','wisdom','virtue','honesty','patience','kindness','friendship','family','homeland','language','story','poem','question','answer','idea','goal','success','progress','creativity'];
export const STOPWORDS_AR = new Set(['في','من','على','إلى','عن','أن','إن','هذا','هذه','كان','كانت','هو','هي','هم','له','لها','لهذا','التي','الذي','و','أو','ثم','لكن','إذا','كما','بعد','قبل','دون','بين','دون','كل','بعض','غير','مثل','حتى','لا','لم','لن','قد','already']);
export const STOPWORDS_EN = new Set(['the','a','an','and','or','but','if','then','than','that','this','these','those','is','are','was','were','be','been','being','to','of','in','on','at','by','for','with','from','as','it','its','he','she','they','them','his','her','their','we','you','i','not','no','so','very','can','will','would','should','could','has','have','had','do','does','did']);

export function randomWords(list, count, unique = true) {
  const pool = [...list];
  const result = [];
  const n = Math.min(count, unique ? pool.length : count);
  for (let i = 0; i < n; i++) {
    const buffer = new Uint32Array(1);
    crypto.getRandomValues(buffer);
    const index = unique ? buffer[0] % pool.length : buffer[0] % list.length;
    result.push(unique ? pool.splice(index, 1)[0] : list[index]);
  }
  return result;
}
