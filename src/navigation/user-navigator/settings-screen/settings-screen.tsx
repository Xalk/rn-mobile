import React from 'react';
import DefaultLayout from "@/components/layouts/default-layout";
import ThemeSwitch from "./components/theme-switch";
import {VStack} from "@/components/ui/vstack";

const SettingsScreen = () => {
  return (
    <DefaultLayout>
        <DefaultLayout.Header title='Settings'/>
       <VStack className='mt-4 px-4'>
           <ThemeSwitch/>
       </VStack>
    </DefaultLayout>
  );
};

export default SettingsScreen;
