import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import NavBar from '../../components/NavBar';

interface LayoutProps {
  children: ReactNode;  // Esto es para tipar el 'children' correctamente
  onHomePress: () => void;
  onCategoriesPress: () => void;
  onSearchPress: () => void;
  onCartPress: () => void;
  onPersonPress: () => void;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  onHomePress,
  onCategoriesPress,
  onSearchPress,
  onCartPress,
  onPersonPress,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>{children}</View>
      <NavBar
        onHomePress={onHomePress}
        onCategoriesPress={onCategoriesPress}
        onSearchPress={onSearchPress}
        onCartPress={onCartPress}
        onPersonPress={onPersonPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    paddingBottom: 80,  // Deja espacio para la barra de navegación
  },
});

export default Layout;