import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import WelcomeScreen from "../screens/WelcomeScreen";
import GuardarScreen from "../screens/GuardarScreen";
import LeerScreen from "../screens/LeerScreen";
import EditarEliminarScreen from "../screens/EditarEliminarScreen";
import ApiScreen from "../screens/ApiScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();


function MySytack(){
    return(
        <Stack.Navigator
    screenOptions={{headerShown:false}}
    >
        <Stack.Screen name="Welcome" component={WelcomeScreen}/>
        <Stack.Screen name="Tab" component={MyTab}/>
    </Stack.Navigator>
    )
    
}

function MyTab(){
    return(
    <Tab.Navigator>
        <Tab.Screen name="Guardar"component={GuardarScreen}/>
        <Tab.Screen name="Leer" component={LeerScreen}/>
        <Tab.Screen name="Editar" component={EditarEliminarScreen}/>
        <Tab.Screen name="Api" component={ApiScreen}/>
    </Tab.Navigator>
    )
}

export default function MainNav(){
    return(
        <NavigationContainer>
            <MySytack/>
        </NavigationContainer>
    )
}