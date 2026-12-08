import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { useRide, useBookingsForRide, useMessages, bookSeat, cancelSeat, deleteRide, sendMessage } from '../data';
import { useSession } from '../session';
import { useLang, fmtDate, fmtTime } from '../i18n';
import { Card, Button, s } from '../components/UI';
import { C } from '../theme';

export default function RideScreen({ route, navigation }) {
  const { id } = route.params;
  const { t, lang } = useLang();
  const { user, profile } = useSession();
  const ride = useRide(id);
  const bookings = useBookingsForRide(id);
  const isDriver = ride && ride.driver === user.uid;
  const mine = bookings.some((b) => b.rider === user.uid);
  const messages = useMessages(id, !!ride && (isDriver || mine));
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const [confirmDel, setConfirmDel] = useState(false);

  if (ride === undefined) return <Text style={s.empty}>{t('loading')}</Text>;
  if (ride === null) return <Text style={s.empty}>{t('none')}</Text>;

  const act = (fn) => async () => { setErr(''); try { await fn(); } catch (e) { setErr(t('err')); } };
  const send = act(async () => { const v = text.trim(); if (!v) return; setText(''); await sendMessage(id, user, profile, v); });

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Text style={s.h2}>{fmtDate(ride.date, lang)}</Text>
        <Card>
          <View style={s.stop}><Text style={s.time}>{fmtTime(ride.time, lang)}</Text><View style={s.dot} /><Text style={s.place}>{ride.from}</Text></View>
          <View style={s.stop}><Text style={s.time}>{fmtTime(ride.arr, lang)}</Text><View style={s.sq} /><Text style={s.place}>{ride.to}</Text></View>
          {!!ride.notes && <Text style={s.note}>{ride.notes}</Text>}
        </Card>
        <Card style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={s.av}><Text style={s.avTx}>{(ride.driverName || '?')[0].toUpperCase()}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={s.name}>{ride.driverName}</Text>
            <Text style={s.meta}>{ride.car}{ride.women ? ` · ${t('womenTag')}` : ''}</Text>
          </View>
          <Text style={s.price}>{Number(ride.price).toFixed(2)} $</Text>
        </Card>

        {!!err && <Text style={s.err}>{err}</Text>}

        {isDriver ? (
          <>
            <Card>
              <Text style={s.name}>{t('passengers')}</Text>
              {bookings.length ? bookings.map((b) => <Text key={b.id} style={{ color: C.ink }}>{b.riderName}</Text>) : <Text style={s.note}>{t('noPas')}</Text>}
            </Card>
            <Text style={s.msg}>{t('yours')}</Text>
            <Button kind="danger" title={confirmDel ? `${t('del')} ?` : t('del')}
              onPress={confirmDel ? act(async () => { await deleteRide(id); navigation.goBack(); }) : () => setConfirmDel(true)} />
          </>
        ) : mine ? (
          <>
            <Text style={s.msg}>{t('booked')}</Text>
            <Button kind="ghost" title={t('cancel')} onPress={act(() => cancelSeat(id, user))} />
          </>
        ) : (
          <>
            <Button title={ride.seatsLeft > 0 ? `${t('book')} · ${t('left')(ride.seatsLeft)}` : t('full')}
              disabled={ride.seatsLeft <= 0} onPress={act(() => bookSeat(id, user, profile))} />
            <Text style={s.note}>{t('pay')}</Text>
          </>
        )}

        <Card>
          <Text style={s.name}>{t('chat')}</Text>
          {isDriver || mine ? (
            <>
              {messages.map((m) => (
                <View key={m.id} style={{ alignSelf: m.from === user.uid ? 'flex-end' : 'flex-start', maxWidth: '80%', backgroundColor: m.from === user.uid ? C.deep : C.bg, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8 }}>
                  <Text style={{ color: m.from === user.uid ? '#fff' : C.ink, fontSize: 15 }}>{m.text}</Text>
                  <Text style={{ color: m.from === user.uid ? C.sub : C.mute, fontSize: 11 }}>{m.fromName}</Text>
                </View>
              ))}
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TextInput value={text} onChangeText={setText} placeholder={t('chatPh')} placeholderTextColor={C.mute} accessibilityLabel={t('chatPh')}
                  onSubmitEditing={send} returnKeyType="send" maxLength={500}
                  style={{ flex: 1, borderWidth: 1, borderColor: C.line, borderRadius: 999, paddingHorizontal: 16, minHeight: 48, color: C.ink }} />
                <Pressable accessibilityRole="button" accessibilityLabel={t('send')} onPress={send}
                  style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: C.deep, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 18 }}>➤</Text>
                </Pressable>
              </View>
            </>
          ) : <Text style={s.note}>{t('chatOnly')}</Text>}
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
