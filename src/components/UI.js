import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { C } from '../theme';
import { useLang, fmtTime } from '../i18n';

export function Field({ label, ...props }) {
  return (
    <View style={s.field}>
      <Text style={s.label}>{label}</Text>
      <TextInput accessibilityLabel={label} placeholderTextColor={C.mute} style={s.input} {...props} />
    </View>
  );
}

export function Button({ title, onPress, kind = 'primary', disabled }) {
  const st = kind === 'primary' ? s.primary : kind === 'danger' ? s.danger : s.ghost;
  const tx = kind === 'primary' ? s.primaryTx : kind === 'danger' ? s.dangerTx : s.ghostTx;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled}
      style={({ pressed }) => [s.btn, st, (pressed || disabled) && { opacity: 0.6 }]}>
      <Text style={[s.btnTx, tx]}>{title}</Text>
    </Pressable>
  );
}

export function Card({ children, style }) {
  return <View style={[s.card, style]}>{children}</View>;
}

export function RideCard({ ride, onPress }) {
  const { t, lang } = useLang();
  const initial = (ride.driverName || '?')[0].toUpperCase();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.card, pressed && { opacity: 0.85 }]}>
      <View style={s.rowTop}>
        <View style={{ flex: 1, gap: 10 }}>
          <View style={s.stop}><Text style={s.time}>{fmtTime(ride.time, lang)}</Text><View style={s.dot} /><Text style={s.place}>{ride.from}</Text></View>
          <View style={s.stop}><Text style={s.time}>{fmtTime(ride.arr, lang)}</Text><View style={s.sq} /><Text style={s.place}>{ride.to}</Text></View>
        </View>
        <Text style={s.price}>{Number(ride.price).toFixed(2)} $</Text>
      </View>
      <View style={s.who}>
        <View style={s.av}><Text style={s.avTx}>{initial}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{ride.driverName}</Text>
          <Text style={s.meta}>{ride.car}{ride.women ? ` · ${t('womenTag')}` : ''}</Text>
        </View>
        <Text style={s.pill}>{ride.seatsLeft > 0 ? t('left')(ride.seatsLeft) : t('full')}</Text>
      </View>
    </Pressable>
  );
}

export const s = StyleSheet.create({
  field: { marginBottom: 12, gap: 4 },
  label: { fontSize: 13, fontWeight: '600', color: C.mute },
  input: { borderWidth: 1, borderColor: C.line, backgroundColor: C.bg, borderRadius: 12, paddingHorizontal: 12, minHeight: 48, fontSize: 16, color: C.ink },
  btn: { borderRadius: 14, minHeight: 50, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  primary: { backgroundColor: C.accent }, ghost: { borderWidth: 2, borderColor: C.line }, danger: { borderWidth: 2, borderColor: C.bad },
  btnTx: { fontSize: 16, fontWeight: '700' }, primaryTx: { color: C.ink }, ghostTx: { color: C.ink }, dangerTx: { color: C.bad },
  card: { backgroundColor: C.card, borderRadius: 18, padding: 16, gap: 12 },
  rowTop: { flexDirection: 'row', gap: 12 },
  stop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  time: { fontWeight: '700', fontSize: 15, width: 64, color: C.ink },
  place: { flex: 1, fontSize: 15, color: C.ink },
  dot: { width: 11, height: 11, borderRadius: 6, borderWidth: 3, borderColor: C.ok },
  sq: { width: 11, height: 11, borderRadius: 3, backgroundColor: C.accent },
  price: { fontWeight: '700', fontSize: 20, color: C.ink },
  who: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: C.line, paddingTop: 12 },
  av: { width: 38, height: 38, borderRadius: 19, backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center' },
  avTx: { color: C.ok, fontWeight: '700' },
  name: { fontWeight: '600', fontSize: 14, color: C.ink }, meta: { fontSize: 12, color: C.mute },
  pill: { fontSize: 12, fontWeight: '700', color: C.ok, backgroundColor: C.soft, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, overflow: 'hidden' },
  h2: { fontSize: 20, fontWeight: '700', color: C.ink },
  note: { fontSize: 13, color: C.mute },
  msg: { backgroundColor: C.soft, borderRadius: 14, padding: 12, color: C.deep, fontSize: 14 },
  err: { backgroundColor: '#FDECEA', borderRadius: 14, padding: 12, color: C.bad, fontSize: 14 },
  empty: { textAlign: 'center', color: C.mute, padding: 24 },
});
