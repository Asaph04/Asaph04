import React, { useState } from 'react';
import { View, Text, Pressable, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { saveProfile } from '../data';
import { useSession } from '../session';
import { useLang } from '../i18n';
import { Field, Button, s } from '../components/UI';
import { C } from '../theme';

export default function AuthScreen() {
  const { t, lang, setLang } = useLang();
  const { refresh } = useSession();
  const [mode, setMode] = useState('up');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setErr(''); setBusy(true);
    try {
      if (mode === 'up') {
        if (!firstName.trim()) throw new Error('name');
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await saveProfile(cred.user.uid, firstName.trim());
        await refresh(cred.user);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (e) {
      const code = e?.code || e?.message || '';
      console.warn('Momaride auth error:', code, e?.message);
      const known = t(code);
      setErr(known !== code ? known : `${t('authErr')} (${code})`);
    } finally { setBusy(false); }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.deep }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, justifyContent: 'space-between', gap: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 6 }}>
            {['fr', 'en'].map((l) => (
              <Pressable key={l} accessibilityRole="button" accessibilityState={{ selected: lang === l }} onPress={() => setLang(l)}
                style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: lang === l ? '#fff' : 'rgba(255,255,255,0.14)' }}>
                <Text style={{ fontWeight: '700', color: lang === l ? C.deep : '#fff' }}>{l.toUpperCase()}</Text>
              </Pressable>
            ))}
          </View>
          <View style={{ gap: 10 }}>
            <Text style={{ fontSize: 44, fontWeight: '700', color: '#fff' }}>moma<Text style={{ color: C.accent }}>ride</Text></Text>
            <Text style={{ fontSize: 22, fontWeight: '700', color: '#fff' }}>{t('tagline')}</Text>
          </View>
          <View style={[s.card, { gap: 4 }]}>
            {mode === 'up' && <Field label={t('firstName')} value={firstName} onChangeText={setFirstName} autoComplete="given-name" />}
            <Field label={t('email')} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
            <Field label={t('password')} value={password} onChangeText={setPassword} secureTextEntry autoComplete="password" />
            {!!err && <Text style={[s.err, { marginBottom: 10 }]}>{err}</Text>}
            <Button title={mode === 'up' ? t('signUp') : t('signIn')} onPress={submit} disabled={busy} />
            <Pressable accessibilityRole="button" onPress={() => { setMode(mode === 'up' ? 'in' : 'up'); setErr(''); }} style={{ padding: 12, alignItems: 'center' }}>
              <Text style={{ color: C.ok, fontWeight: '600' }}>{mode === 'up' ? t('switchToIn') : t('switchToUp')}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
