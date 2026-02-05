import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React from "react";
import { colors } from "../Colors";

const ThemedCard = ({ style, children, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme];
  return (
    <View
      style={[style, styles.card, { backgroundColor: theme.cardBackground }]}
      {...props}
    >
      {children}
    </View>
  );
};

export default ThemedCard;

const styles = StyleSheet.create({
  card: {
    padding: 30,
    borderRadius: 5,
  },
});
