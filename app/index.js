import { View, ScrollView, SafeAreaViewBase } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { Stack, useRouter } from "expo-router";

import { COLORS, icons, images, SIZES } from "../constants";
import Components from "../components";

const { ScreenHeaderBtn, Welcome, Nearbyjobs, Popularjobs } = Components;

const Home = () => {
 const router = useRouter();
 return (
  <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
   <Stack.Screen
    options={{
     headerStyle: { backgroundColor: COLORS.lightWhite },
     headerShadowVisible: false,
     headerLeft: () => <ScreenHeaderBtn iconUrl={icons.menu} dimension="60%" />,
     headerRight: () => (
      <ScreenHeaderBtn iconUrl={icons.profile} dimension="100%" />
     ),
     headerTitle: "",
    }}
   />

   <ScrollView showsVerticalScrollIndicator={false}>
    <View style={{ flex: 1, padding: SIZES.medium }}>
     <Welcome />
     <Popularjobs />
     <Nearbyjobs />
    </View>
   </ScrollView>
  </SafeAreaView>
 );
};

export default Home;
