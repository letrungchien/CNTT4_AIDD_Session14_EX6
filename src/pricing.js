// Tính tiền đơn giặt và dòng hóa đơn in ở quầy.
// Viết từ 2024, sửa nhiều lần theo bảng giá dán ở quầy. Chưa có test.
// d = { service, kg, item_count, rush, member }
const { vnd } = require('./utils/money');

function calculatePrice(d) {
  var total = 0;
  var kg = d.kg;
  if (d.service === 'wash_dry') {
    if (kg < 3) kg = 3;
    kg = Math.ceil(kg * 2) / 2;
    total = kg * 15000;
    if (d.member && kg > 5) total = total - total * 10 / 100;
    if (d.rush) total = total + total * 50 / 100;
    total = Math.round(total / 1000) * 1000;
    return total;
  }
  if (d.service === 'wash_iron') {
    if (kg < 3) kg = 3;
    kg = Math.ceil(kg * 2) / 2;
    total = kg * 25000;
    if (d.member && kg > 5) total = total - total * 10 / 100;
    if (d.rush) total = total + total * 50 / 100;
    total = Math.round(total / 1000) * 1000;
    return total;
  }
  if (d.service === 'iron') {
    if (kg < 2) kg = 2;
    kg = Math.ceil(kg * 2) / 2;
    total = kg * 12000;
    if (d.member && kg > 5) total = total - total * 10 / 100;
    if (d.rush) total = total + total * 30 / 100;
    total = Math.round(total / 1000) * 1000;
    return total;
  }
  if (d.service === 'dry_clean') {
    var itemCount = d.item_count;
    if (!itemCount) itemCount = 0;
    total = itemCount * 60000;
    if (d.member && itemCount > 5) total = total - total * 10 / 100;
    if (d.rush) total = total + total * 50 / 100;
    total = Math.round(total / 1000) * 1000;
    return total;
  }
  return -1;
}

function invoiceLine(d) {
  var line = '';
  var kg = d.kg;
  if (d.service === 'wash_dry') {
    if (kg < 3) kg = 3;
    kg = Math.ceil(kg * 2) / 2;
    line = 'Giặt sấy ' + String(kg).replace('.', ',') + ' kg x ' + vnd(15000);
    if (d.member && kg > 5) line = line + ', thành viên -10%';
    if (d.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(d));
    return line;
  }
  if (d.service === 'wash_iron') {
    if (kg < 3) kg = 3;
    kg = Math.ceil(kg * 2) / 2;
    line = 'Giặt ủi ' + String(kg).replace('.', ',') + ' kg x ' + vnd(25000);
    if (d.member && kg > 5) line = line + ', thành viên -10%';
    if (d.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(d));
    return line;
  }
  if (d.service === 'iron') {
    if (kg < 2) kg = 2;
    kg = Math.ceil(kg * 2) / 2;
    line = 'Ủi ' + String(kg).replace('.', ',') + ' kg x ' + vnd(12000);
    if (d.member && kg > 5) line = line + ', thành viên -10%';
    if (d.rush) line = line + ', gấp +30%';
    line = line + ' = ' + vnd(calculatePrice(d));
    return line;
  }
  if (d.service === 'dry_clean') {
    var itemCount = d.item_count;
    if (!itemCount) itemCount = 0;
    line = 'Giặt khô ' + itemCount + ' món x ' + vnd(60000);
    if (d.member && itemCount > 5) line = line + ', thành viên -10%';
    if (d.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(d));
    return line;
  }
  return 'Dịch vụ không rõ: ' + d.service;
}

module.exports = { calculatePrice, invoiceLine };
