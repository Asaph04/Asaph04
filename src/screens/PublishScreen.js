import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, KeyboardAvoidingView, Platform } from 'react-native';
import { createRide } from '../data';
import { useSession } from '../session';
import { useLang } from '../i18n';
import { Field, Button, s } from '../components/UI';
import { C, today } from '../theme';

const isDate = (x) => /^\d{4}-\d{2}-\d{2}$/.test(x);
const isTime = (x) => /^([01]\d|2[0-3]):[0-5]\d$/.test(x);

export default function PublishScreen({ navigation }) {
  const { t } = useLang();
  const { user, profile } = useSession();
  const [f, setF] = useState({ from: '', to: '', date: today(), time: '07:00', arr: '07:55', seats: '3', price: '8', car: '', notes: '', women: false });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (v) => setF((o) => ({ ...o, [k]: v }));

  const submit = async () => {
    setMsg(null);
    const seats = Math.min(4, Math.max(1, parseInt(f.seats, 10) || 0));
    if (!f.from.trim() || !f.to.trim() || !isDate(f.date) || f.date < today() || !isTime(f.time) || (f.arr && !isTime(f.arr))) {
      setMsg({ err: true, text: t('fill') }); return;
    }
    setBusy(true);
    try {
      await createRide(user, profile, {
        from: f.from.trim(), to: f.to.trim(), date: f.date, time: f.time, arr: f.arr, seats,
        price: Math.max(0, parseFloat(f.price) || 0), car: f.car.trim(), notes: f.notes.trim(), women: f.women,
      });
      setMsg({ err: false, text: t('published') });
      navigation.navigate('Mine');
    } catch (e) { setMsg({ err: true, text: t('err') }); } finally { setBusy(false); }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }}>
        {msg && <Text style={msg.err ? s.err : s.msg}>{msg.text}</Text>}
        <View style={s.card}>
          <Field label={t('from')} value={f.from} onChangeText={set('from')} placeholder="Brampton — Bramalea GO" />
          <Field label={t('to')} value={f.to} onChangeText={set('to')} placeholder="Toronto — Union Station" />
          <Field label={t('date')} value={f.date} onChangeText={set('date')} />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}><Field label={t('time')} value={f.time} onChangeText={set('time')} /></View>
            <View style={{ flex: 1 }}><Field label={t('arr')} value={f.arr} onChangeText={set('arr')} /></View>
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}><Field label={t('seats')} value={f.seats} onChangeText={set('seats')} keyboardType="number-pad" /></View>
            <View style={{ flex: 1 }}><Field label={t('price')} value={f.price} onChangeText={set('price')} keyboardType="decimal-pad" /></View>
          </View>
          <Field label={t('car')} value={f.car} onChangeText={set('car')} />
          <Field label={t('notes')} value={f.notes} onChangeText={set('notes')} multiline />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 15, color: C.ink }}>{t('women')}</Text>
            <Switch value={f.women} onValueChange={set('women')} trackColor={{ true: C.ok }} accessibilityLabel={t('women')} />
          </View>
          <Button title={t('publishBtn')} onPress={submit} disabled={busy} />
          <Text style={s.note}>{t('pay')}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
