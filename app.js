'use strict';
const byId = id => document.getElementById(id);
const text = {
  en: {
    heading:'A link you can print.', intro:'Turn a public Telegram handle, a bot or a web page into a link and QR code.',
    public:'Public link', botTab:'Bot start', share:'Share a page', example:'Try an example', clear:'Clear',
    result:'Your link', copy:'Copy link', qr:'Scan to preview', empty:'Your QR will appear here', save:'Download PNG',
    scan:'Check the destination before printing.', privacy:'Generated locally. Use public information only. No lookup or tracking.',
    guide:'Which link should I use?', guide1:'Public link accepts a standard username or a public post. Check who owns it before sharing. Private invites and links with extra parameters are unsupported.',
    guide2:'Bot start passes a public label to a bot you manage. Never use passwords, access tokens or personal identifiers.',
    guide3:'Share a page opens the Telegram sharing dialog when someone uses the link. Campaign tags are added to the destination only if you supply a campaign name.',
    independent:'Independent tool. No affiliation with Telegram.', directory:'Browse communities on TgramLink ↗',
    handle:'Public username or post URL', robot:'Bot username', start:'Start parameter', page:'Public HTTPS page',
    message:'Message (optional)', campaign:'Campaign name (optional)', blank:'Enter a destination or try an example.',
    name:'Use a standard 5–32 character public handle or t.me/handle/123. Leave out private invites, queries and spaces.',
    post:'Enter a valid positive post number.', bot:'Enter a bot username ending in bot, without a post number.',
    token:'Use 1–64 letters (A–Z), digits, underscores or hyphens.', site:'Enter a public HTTPS address with a domain name.',
    long:'Shorten the page address or message to fit a readable QR.', utm:'This URL already contains campaign tags. Leave the campaign name blank to preserve them.',
    ready:'Format checked only. The destination has not been contacted.', copied:'Copied.', manual:'Select the link and copy it manually.',
    sample:'Example only. Replace it with your own information before sharing.', type:'Link type', failed:'QR unavailable. Check the local QR library.'
  },
  vi: {
    heading:'Tạo link và mã QR để in.', intro:'Dùng tên Telegram công khai, bot hoặc trang web để tạo liên kết và mã QR.',
    public:'Link công khai', botTab:'Mở bot', share:'Chia sẻ web', example:'Thử ví dụ', clear:'Xóa',
    result:'Liên kết của bạn', copy:'Sao chép', qr:'Quét để xem trước', empty:'Mã QR sẽ hiện ở đây', save:'Tải ảnh PNG',
    scan:'Kiểm tra đích đến trước khi in.', privacy:'Xử lý tại máy. Chỉ dùng thông tin công khai. Không tra cứu hay theo dõi.',
    guide:'Nên dùng loại liên kết nào?', guide1:'Link công khai dùng tên thông thường hoặc bài đăng công khai. Hãy kiểm tra chủ sở hữu trước khi chia sẻ. Không hỗ trợ lời mời riêng hoặc link có thêm tham số.',
    guide2:'Mở bot gửi một nhãn công khai tới bot bạn quản lý. Đừng nhập mật khẩu, mã truy cập hay thông tin nhận dạng cá nhân.',
    guide3:'Chia sẻ web mở hộp thoại chia sẻ Telegram khi người nhận dùng link. Công cụ chỉ thêm tham số UTM vào trang đích nếu bạn nhập tên chiến dịch.',
    independent:'Công cụ độc lập, không liên kết với Telegram.', directory:'Khám phá cộng đồng trên TgramLink ↗',
    handle:'Tên công khai hoặc link bài đăng', robot:'Tên bot', start:'Tham số start', page:'Trang HTTPS công khai',
    message:'Lời nhắn (tùy chọn)', campaign:'Tên chiến dịch (tùy chọn)', blank:'Nhập địa chỉ hoặc thử ví dụ.',
    name:'Dùng tên công khai thông thường dài 5–32 ký tự hoặc t.me/tenkenh/123. Không dùng lời mời riêng, tham số hay khoảng trắng.',
    post:'Nhập mã bài đăng là số nguyên dương hợp lệ.', bot:'Nhập tên kết thúc bằng bot, không kèm mã bài đăng.',
    token:'Dùng 1–64 chữ cái A–Z không dấu, chữ số, gạch dưới hoặc gạch ngang.', site:'Nhập địa chỉ HTTPS công khai có tên miền.',
    long:'Rút gọn địa chỉ hoặc lời nhắn để mã QR dễ quét.', utm:'Link đã có tham số UTM. Bỏ trống tên chiến dịch để giữ nguyên.',
    ready:'Chỉ kiểm tra định dạng. Công cụ chưa truy cập đích đến.', copied:'Đã sao chép.', manual:'Hãy chọn liên kết và sao chép thủ công.',
    sample:'Đây là ví dụ. Hãy thay bằng thông tin của bạn trước khi chia sẻ.', type:'Loại liên kết', failed:'Không tạo được QR. Hãy kiểm tra thư viện QR cục bộ.'
  }
};
const schema = {public:['handle'],bot:['robot','start'],share:['page','message','campaign']};
const examples = {handle:'@sample_channel',robot:'@sample_demo_bot',start:'spring_26',page:'https://example.org/news',message:'Open day',campaign:'spring'};
let mode = 'public', lang = 'en', sample = false;
const tr = key => text[lang][key];
const inputs = () => [...byId('fields').querySelectorAll('input')];
const canvas = byId('code');
function render(values = []) {
  document.documentElement.lang = lang;
  byId('lang').lang = lang === 'en' ? 'vi' : 'en';
  byId('lang').textContent = lang === 'en' ? 'Tiếng Việt' : 'English';
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = tr(el.dataset.t));
  document.querySelector('.modes').setAttribute('aria-label',tr('type'));
  document.querySelectorAll('[data-mode]').forEach(el => el.setAttribute('aria-pressed',String(el.dataset.mode === mode)));
  byId('fields').replaceChildren();
  schema[mode].forEach((k,i) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    label.htmlFor = input.id = k;
    label.textContent = tr(k);
    input.placeholder = examples[k];
    input.value = values[i] || '';
    input.maxLength = 2048;
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.setAttribute('autocapitalize','off');
    input.setAttribute('aria-describedby','status');
    input.addEventListener('input', () => { sample = false; update(); });
    byId('fields').append(label,input);
  });
  update();
}
function update() {
  const fields = inputs();
  const values = fields.map(el => el.value);
  byId('out').textContent = '—';
  byId('save').disabled = byId('copy').disabled = true;
  canvas.hidden = true;
  canvas.width = 320;
  byId('empty').hidden = false;
  const status = byId('status');
  status.className = '';
  fields.forEach(el => el.removeAttribute('aria-invalid'));
  if (!values.some(Boolean)) { status.textContent = tr('blank'); return; }
  try {
    const link = mode === 'public' ? TelegramLinks.publicLink(values[0]).link :
      mode === 'bot' ? TelegramLinks.botLink(...values) : TelegramLinks.shareLink(...values);
    const qr = qrcode(0,'M');
    qr.addData(link, 'Byte');
    qr.make();
    const n = qr.getModuleCount(), scale = 12;
    canvas.width = canvas.height = (n+8)*scale;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = '#10274b';
    for (let y=0;y<n;y++) for (let x=0;x<n;x++) {
      if (qr.isDark(y,x)) ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
    }
    canvas.hidden = false;
    byId('empty').hidden = true;
    byId('out').textContent = link;
    byId('save').disabled = byId('copy').disabled = false;
    status.textContent = tr(sample ? 'sample' : 'ready');
  } catch (e) {
    const key = e instanceof RangeError && Object.hasOwn(text.en,e.message) ? e.message : 'failed';
    const pos = key === 'utm' || (mode === 'share' && key === 'token') ? 2 : key === 'token' ? 1 : 0;
    fields[pos].setAttribute('aria-invalid','true');
    status.textContent = tr(key);
    status.className = 'error';
  }
}
byId('lang').onclick = () => { lang = lang === 'en' ? 'vi' : 'en'; render(inputs().map(el => el.value)); };
document.querySelectorAll('[data-mode]').forEach(el => el.onclick = () => {
  if (el.dataset.mode === mode) return;
  mode = el.dataset.mode; sample = false; render(); inputs()[0].focus();
});
byId('example').onclick = () => { sample = true; render(schema[mode].map(k => examples[k])); inputs()[0].select(); };
byId('clear').onclick = () => { sample = false; render(); inputs()[0].focus(); };
byId('copy').onclick = async () => {
  const url = byId('out').textContent;
  let result;
  try { await navigator.clipboard.writeText(url); result = 'copied'; } catch { result = 'manual'; }
  if (url === byId('out').textContent) byId('status').textContent = tr(result);
};
byId('save').onclick = () => {
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = 'telegram-qr.png';
  a.click();
};
render();
