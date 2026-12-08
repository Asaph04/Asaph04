import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useRides, useMyBookings } from '../data';
import { useSession } from '../session';
import { useLang } from '../i18n';
import { RideCard, Button, s } from '../components/UI';
import { C } from '../theme';

export default function MyTripsScreen({ navigation }) {
  const { t, lang, setLang } = useLang();
  const { user, profile } = useSession();
  const rides = useRides() || [];
  const booked = useMyBookings(user.uid);
  const driving = rides.filter((r) => r.driver === user.uid);
  const riding = rides.filter((r) => booked.includes(r.id));
  const open = (r) => () => navigation.navigate('Ride', { id: r.id });

  return (
    <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={s.h2}>{profile?.firstName}</Text>
      <Text style={s.h2}>{t('asDriver')}</Text>
      {driving.length ? driving.map((r) => <RideCard key={r.id} ride={r} onPress={open(r)} />) : <Text style={s.empty}>{t('noneMine')}</Text>}
      <Text style={s.h2}>{t('asRider')}</Text>
      {riding.length ? riding.map((r) => <RideCard key={r.id} ride={r} onPress={open(r)} />) : <Text style={s.empty}>{t('noneMine')}</Text>}
      <View style={{ gap: 10, marginTop: 12 }}>
        <Button kind="ghost" title={`${t('language')} : ${lang === 'fr' ? 'English' : 'Français'}`} onPress={() => setLang(lang === 'fr' ? 'en' : 'fr')} />
        <Button kind="danger" title={t('logout')} onPress={() => signOut(auth)} />
      </View>
    </ScrollView>
  );
}
