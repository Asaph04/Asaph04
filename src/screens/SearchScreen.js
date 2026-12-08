import React, { useMemo, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useRides } from '../data';
import { useLang, fmtDate } from '../i18n';
import { Field, Button, RideCard, s } from '../components/UI';
import { C } from '../theme';

const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function SearchScreen({ navigation }) {
  const { t, lang } = useLang();
  const rides = useRides();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [q, setQ] = useState({ from: '', to: '', date: '' });

  const list = useMemo(() => (rides || []).filter((r) =>
    (!q.from || norm(r.from).includes(norm(q.from))) &&
    (!q.to || norm(r.to).includes(norm(q.to))) &&
    (!q.date || r.date === q.date)), [rides, q]);

  const header = (
    <View style={{ gap: 14 }}>
      <View style={{ backgroundColor: C.deep, marginHorizontal: -16, marginTop: -16, padding: 20, paddingBottom: 24 }}>
        <Text style={{ fontSize: 28, fontWeight: '700', color: '#fff' }}>{t('where')}</Text>
        <Text style={{ color: C.sub, marginTop: 4 }}>{t('tagline')}</Text>
      </View>
      <View style={s.card}>
        <Field label={t('from')} value={from} onChangeText={setFrom} placeholder="Brampton" />
        <Field label={t('to')} value={to} onChangeText={setTo} placeholder="Toronto" />
        <Field label={t('date')} value={date} onChangeText={setDate} placeholder={t('anyDate')} />
        <Button title={t('search')} onPress={() => setQ({ from: from.trim(), to: to.trim(), date: date.trim() })} />
      </View>
      <Text style={s.note}>{rides === null ? t('loading') : t('results')(list.length)}</Text>
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: C.bg }}
      contentContainerStyle={{ padding: 16, gap: 12 }}
      data={list}
      keyExtractor={(r) => r.id}
      ListHeaderComponent={header}
      ListEmptyComponent={rides !== null ? <Text style={s.empty}>{t('none')}</Text> : null}
      renderItem={({ item, index }) => (
        <View style={{ gap: 8 }}>
          {(index === 0 || list[index - 1].date !== item.date) && <Text style={[s.note, { fontWeight: '700' }]}>{fmtDate(item.date, lang)}</Text>}
          <RideCard ride={item} onPress={() => navigation.navigate('Ride', { id: item.id })} />
        </View>
      )}
    />
  );
}
