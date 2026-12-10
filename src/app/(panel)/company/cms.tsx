import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { AppModal, Button, Card, CellAction, ConfirmModal, DataTable, Grid, Input, Page, PageHeader, Row, SuccessModal, Tabs } from '@/components/ui';
import { range } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/company/cms.styles';

const AUDIENCE = ['User', 'Driver'] as const;
const PAGES = ['Privacy Policy', 'Terms of Use', 'About Us', 'FAQ', 'Contact Us', 'SOS'] as const;
type P = (typeof PAGES)[number];
const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

export default function Cms() {
  const [aud, setAud] = useState<(typeof AUDIENCE)[number]>('User');
  const [page, setPage] = useState<P>('Privacy Policy');
  const [edit, setEdit] = useState(false);
  const [faq, setFaq] = useState(false);
  const [del, setDel] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const save = () => {
    setEdit(false);
    setMsg(`${page} saved for ${aud} app!`);
  };

  return (
    <Page>
      <PageHeader title="CMS Management" subtitle="Policy and help content for the user and driver apps, in English and Hindi." />
      <Tabs tabs={AUDIENCE} value={aud} onChange={setAud} />
      <Tabs tabs={PAGES} value={page} onChange={(p) => { setPage(p); setEdit(false); }} size="sm" />

      {(page === 'Privacy Policy' || page === 'Terms of Use' || page === 'About Us') && (
        <Card style={styles.cmsCard}>
          <Row style={styles.cmsRow}>
            <Button title={edit ? 'Save' : 'Edit'} icon={edit ? 'checkmark' : 'pencil'} variant={edit ? 'primary' : 'secondary'} onPress={() => (edit ? save() : setEdit(true))} />
          </Row>
          <Grid min={320} gap={16}>
            <Input label="English" multiline editable={edit} defaultValue={LOREM.repeat(3)} style={styles.cmsBlock} />
            <Input label="Hindi" multiline editable={edit} defaultValue={LOREM.repeat(3)} style={styles.cmsBlock} />
          </Grid>
        </Card>
      )}

      {page === 'FAQ' && (
        <>
          <Row style={styles.cmsRow}>
            <Button title="Add FAQ" icon="add" onPress={() => setFaq(true)} />
          </Row>
          <Grid min={460}>
            {(['English', 'Hindi'] as const).map((lang) => (
              <View key={lang} style={styles.cmsBlock2}>
                <Text style={styles.cmsTitle}>{lang}</Text>
                <DataTable
                  pageSize={4}
                  data={range(6).map((i) => ({ q: `Question ${i + 1}: How do I book a chauffeur?`, a: LOREM.slice(0, 90) }))}
                  columns={[
                    { key: 'q', title: 'Question', width: 200 },
                    { key: 'a', title: 'Answer', width: 220 },
                    { key: 'd', title: 'Delete', width: 70, render: () => <CellAction icon="trash-outline" color={colors.danger} onPress={() => setDel(true)} /> },
                  ]}
                />
              </View>
            ))}
          </Grid>
        </>
      )}

      {page === 'Contact Us' && (
        <Card style={styles.cmsCard2}>
          <Input label="Email" defaultValue="support@ritzy.app" />
          <Input label="Phone Number" defaultValue="+91 120 4567 890" />
          <Button title="Save" onPress={save} />
        </Card>
      )}

      {page === 'SOS' && (
        <Card style={styles.cmsCard3}>
          {[['Police', '112'], ['Woman Helpline', '1091'], ['Ambulance', '108']].map(([k, v]) => (
            <Row key={k} gap={16}>
              <Text style={styles.cmsLabel}>{k}</Text>
              <Input defaultValue={v} editable={edit} keyboardType="phone-pad" containerStyle={styles.cmsField} />
            </Row>
          ))}
          <Row gap={10} style={styles.cmsRow}>
            <Button title={edit ? 'Cancel' : 'Edit'} variant="secondary" icon="pencil" onPress={() => setEdit(!edit)} />
            <Button title="Save" variant="danger" onPress={save} />
          </Row>
        </Card>
      )}

      <AppModal visible={faq} onClose={() => setFaq(false)} title="Add FAQ" width={760}>
        <Grid min={300} gap={14}>
          <Input label="Question (English)" multiline />
          <Input label="Question (Hindi)" multiline />
          <Input label="Answer (English)" multiline style={styles.cmsBlock3} />
          <Input label="Answer (Hindi)" multiline style={styles.cmsBlock3} />
        </Grid>
        <Button title="Save" onPress={() => { setFaq(false); setMsg('FAQ added!'); }} style={styles.cmsButton} />
      </AppModal>
      <ConfirmModal visible={del} danger message="Delete this FAQ?" confirmText="Delete" onClose={() => setDel(false)} onConfirm={() => { setDel(false); setMsg('FAQ deleted!'); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
