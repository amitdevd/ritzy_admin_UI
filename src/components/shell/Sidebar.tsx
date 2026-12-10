import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { usePathname, useRouter } from 'expo-router';
import { colors, gradients } from '@/theme';
import { MENU } from '@/navigation/menu';
import { FadeIn, Float, webTransition } from '@/components/ui/motion';
import { styles as st } from '@/styles/components/shell/Sidebar.styles';

export function Sidebar({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    MENU.forEach((s) => {
      if (s.items?.some((i) => pathname.startsWith(i.href))) init[s.label] = true;
    });
    return init;
  });

  const go = (href: string) => {
    router.push(href as any);
    onNavigate?.();
  };

  return (
    <LinearGradient colors={gradients.sidebar} style={[st.wrap, { width: collapsed ? 76 : 268 }]}>
      <Float style={st.glow} distance={40} duration={6000}>
        <LinearGradient colors={gradients.glow} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
      </Float>
      <View style={[st.brand, collapsed && st.sidebarBlock]}>
        {collapsed ? (
          <LinearGradient colors={gradients.brand} style={st.mono}>
            <Text style={st.monoText}>R</Text>
          </LinearGradient>
        ) : (
          <>
            <Image source={require('../../../assets/brand/logo-light.png')} style={st.logo} resizeMode="contain" accessibilityLabel="Andy Dev Design" />
            <Text style={st.brandSub}>RITZY · ADMIN CONSOLE</Text>
          </>
        )}
      </View>

      <ScrollView contentContainerStyle={[st.sidebarContent, { paddingHorizontal: collapsed ? 10 : 12 }]} showsVerticalScrollIndicator={false}>
        {MENU.map((section) => {
          const activeSection = section.href ? pathname === section.href : section.items?.some((i) => pathname === i.href);
          const isOpen = !!open[section.label];
          return (
            <View key={section.label} style={st.sidebarBlock2}>
              <Pressable
                onPress={() => (section.href ? go(section.href) : collapsed ? go(section.items![0].href) : setOpen((o) => ({ ...o, [section.label]: !isOpen })))}
                style={({ hovered }: any) => [st.section, webTransition, collapsed && st.sidebarPressable, (hovered || activeSection) && st.sectionHover]}
                accessibilityLabel={section.label}
              >
                {activeSection && section.href && (
                  <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[StyleSheet.absoluteFill, st.sidebarGradient]} />
                )}
                <Ionicons name={section.icon} size={19} color={activeSection ? '#fff' : colors.textOnDarkMuted} />
                {!collapsed && (
                  <>
                    <Text style={[st.sectionText, activeSection && st.sidebarText]} numberOfLines={1}>
                      {section.label}
                    </Text>
                    {section.items && <Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={14} color={colors.textOnDarkMuted} />}
                  </>
                )}
              </Pressable>
              {!collapsed && isOpen && (
                <View style={st.subList}>
                  {section.items!.map((item, n) => {
                    const active = pathname === item.href;
                    return (
                      <FadeIn key={item.href} from="left" offset={10} duration={260} delay={n * 35}>
                      <Pressable onPress={() => go(item.href)} style={({ hovered }: any) => [st.item, webTransition, hovered && st.sidebarPressable2]}>
                        <View style={[st.dot, active && st.sidebarBlock3]} />
                        <Text style={[st.itemText, active && st.sidebarLabel]} numberOfLines={1}>
                          {item.label}
                        </Text>
                      </Pressable>
                      </FadeIn>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
      {!collapsed && (
        <View style={st.footer}>
          <Text style={st.sidebarText2}>v1.3 · Designed by Andy Dev Design</Text>
        </View>
      )}
    </LinearGradient>
  );
}
