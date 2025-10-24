import { ButtonIcon } from "@/components/ButtonIcon";
import { Header } from "@/components/Header";
import { Title } from "@/components/Title";
import { StackRoutesProps } from "@/routes/StackRoutes";
import { BottomRoutesProps } from "@/routes/BottomRoutes";
import { View } from "react-native";
import { useRoute } from "@react-navigation/native";

type RouteParams = BottomRoutesProps<"product">;

export function Product({ navigation, route }: BottomRoutesProps<"product">) {
  const { params } = useRoute<RouteParams["route"]>();

  return (
    <View style={{ flex: 1, padding: 32, paddingTop: 64 }}>
      <Header>
        <ButtonIcon
          name="arrow-circle-left"
          onPress={() => navigation.goBack()}
        />
        {/*<Title>Product {route.params?.id}</Title>*/}
        <Title>Product {params?.id}</Title>
      </Header>
    </View>
  );
}
