import { Drawer } from 'expo-router/drawer';
import { CustomDrawerContent } from '../../components/CustomDrawerContent';
import { useAppTheme } from '../../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function AppLayout() {
  const { colors } = useAppTheme();

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={({ navigation }) => ({
        headerStyle: {
          backgroundColor: colors.background,
          shadowColor: 'transparent',
          elevation: 0,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        },
        headerTintColor: colors.textPrimary,
        headerLeft: () => (
          <Ionicons
            name="menu"
            size={28}
            color={colors.textPrimary}
            style={{ marginLeft: 16 }}
            onPress={() => navigation.toggleDrawer()}
          />
        ),
      })}
    >
      <Drawer.Screen 
        name="dashboard" 
        options={{ title: 'Dashboard' }} 
      />
      <Drawer.Screen 
        name="habits" 
        options={{ title: 'Habits' }} 
      />
      <Drawer.Screen 
        name="journal" 
        options={{ title: 'Journal' }} 
      />
      <Drawer.Screen 
        name="expenses" 
        options={{ title: 'Expenses' }} 
      />
      <Drawer.Screen 
        name="focus" 
        options={{ title: 'Focus Timer' }} 
      />
      <Drawer.Screen 
        name="settings" 
        options={{ title: 'Settings' }} 
      />
    </Drawer>
  );
}
