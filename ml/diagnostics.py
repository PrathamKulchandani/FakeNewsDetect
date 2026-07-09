#!/usr/bin/env python3
import pandas as pd
import hashlib

fake = pd.read_csv('attached_assets/Fake_1761495689245.csv')
real = pd.read_csv('attached_assets/True_1761495689246.csv')

print('fake rows:', len(fake))
print('real rows:', len(real))

fake['content'] = fake['title'].fillna('') + ' ' + fake['text'].fillna('')
real['content'] = real['title'].fillna('') + ' ' + real['text'].fillna('')

print('duplicates in fake file:', fake['content'].duplicated().sum())
print('duplicates in real file:', real['content'].duplicated().sum())

# exact overlap
fake_hashes = set(fake['content'].apply(lambda s: hashlib.sha1(str(s).encode('utf-8')).hexdigest()))
real_hashes = set(real['content'].apply(lambda s: hashlib.sha1(str(s).encode('utf-8')).hexdigest()))
overlap = fake_hashes.intersection(real_hashes)
print('overlap between fake and real (exact):', len(overlap))

if len(overlap) > 0:
    print('\nSome examples that appear in both files (truncated):')
    for h in list(overlap)[:5]:
        # find example in fake
        row = fake[fake['content'].apply(lambda s: hashlib.sha1(str(s).encode('utf-8')).hexdigest()) == h]
        if not row.empty:
            print(row['content'].iloc[0][:300])

print('\nSample fake content (first 2):')
print(fake['content'].head(2).to_list())
print('\nSample real content (first 2):')
print(real['content'].head(2).to_list())
