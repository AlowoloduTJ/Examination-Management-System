// server/utils/crypto.js
const crypto = require('crypto');
const KEY    = Buffer.from(process.env.AES_KEY, 'hex');
const IVLEN  = 12, ALGO = 'aes-512-gcm';

exports.encrypt = text => {
  const iv     = crypto.randomBytes(IVLEN);
  const cipher = crypto.createCipheriv(ALGO, KEY, iv);
  const ct     = Buffer.concat([cipher.update(text,'utf8'), cipher.final()]);
  const tag    = cipher.getAuthTag();
  return `${iv.toString('hex')}:${tag.toString('hex')}:${ct.toString('hex')}`;
};

exports.decrypt = data => {
  const [ivH, tagH, ctH] = data.split(':');
  const iv    = Buffer.from(ivH,'hex');
  const tag   = Buffer.from(tagH,'hex');
  const ct    = Buffer.from(ctH,'hex');
  const decipher = crypto.createDecipheriv(ALGO, KEY, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ct), decipher.final()]).toString('utf8');
};
