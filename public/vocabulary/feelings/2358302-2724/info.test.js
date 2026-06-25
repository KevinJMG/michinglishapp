const data = require('./info.json');

test('user data is valid', () => {
  expect(data.user.username).toBeTruthy();
  expect(data.user.profileImage).toBeTruthy();
  expect(data.user.socialLink).toBeTruthy();
});

test('words array has exactly 4 items', () => {
  expect(data.words.length).toBe(4);
});

test('each word has id, en, es', () => {
  data.words.forEach(word => {
    expect(word.id).toBeTruthy();
    expect(word.en).toBeTruthy();
    expect(word.es).toBeTruthy();
  });
});
