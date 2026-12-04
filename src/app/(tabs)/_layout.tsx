import { NativeTabs } from "expo-router/native-tabs";

export default function TabsLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="other">
        <NativeTabs.Trigger.Label>Other</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="point.bottomleft.forward.to.point.topright.scurvepath"
          md="alt_route"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}