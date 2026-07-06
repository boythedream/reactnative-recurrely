import { styled } from "nativewind";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const Insights = () => {
  return (
    <SafeAreaView className="flex-1 p-4 bg-background">
      <Text className="text-2xl font-bold text-foreground">Insights</Text>
    </SafeAreaView>
  );
};

export default Insights;
