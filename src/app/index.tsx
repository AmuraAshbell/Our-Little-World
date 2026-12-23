import {
  CloudOff,
  Image as ImageIcon,
  Pencil,
  Plus,
} from "lucide-react-native";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  Badge,
  BottomSheet,
  Bubble,
  Button,
  Card,
  Chip,
  Fab,
  SegmentedControl,
  Skeleton,
  StateView,
  TextField,
} from "@/components/ui";
import { colors, size, space, typography } from "@/constants/theme";

const CATEGORIES = ["Trip", "Food", "Gift", "Us", "Other"];

// TEMP (Stage 2A): layar uji komponen. Dibuang di Stage 3.
export default function ComponentPreviewScreen() {
  const [segment, setSegment] = useState("To Do");
  const [category, setCategory] = useState("Trip");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const startLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={typography.h1}>Components (TEMP)</Text>

        <Text style={typography.h3}>Buttons</Text>
        <Button label="Login" block />
        <Button label="Secondary" variant="secondary" block />
        <Button label="Outline" variant="outline" block />
        <Button label="Disabled" disabled block />
        <Button
          label="Tap to load for 2 seconds"
          loading={loading}
          loadingLabel="Signing in…"
          onPress={startLoading}
          block
        />

        <Text style={typography.h3}>Text fields</Text>
        <TextField
          label="Title"
          placeholder="Sunset by the sea"
          value={title}
          onChangeText={setTitle}
        />
        <TextField
          label="Title"
          placeholder="Sunset by the sea"
          error="Please give this memory a title."
        />
        <TextField
          label="Story"
          optional
          multiline
          placeholder="Write what made this moment special…"
        />

        <Text style={typography.h3}>Chips and badges</Text>
        <View style={styles.row}>
          {CATEGORIES.map((item) => (
            <Chip
              key={item}
              label={item}
              selected={item === category}
              onPress={() => setCategory(item)}
            />
          ))}
        </View>
        <View style={styles.row}>
          <Badge label="Upcoming" />
          <Badge label="New" strong />
        </View>

        <Text style={typography.h3}>Segmented control</Text>
        <SegmentedControl
          options={["To Do", "Completed"]}
          value={segment}
          onChange={setSegment}
        />

        <Text style={typography.h3}>Cards</Text>
        <Card>
          <Text style={typography.body}>Default card</Text>
        </Card>
        <Card accent>
          <Text style={typography.body}>Accent card</Text>
        </Card>
        <Card raised>
          <Text style={typography.body}>Raised card</Text>
        </Card>

        <Text style={typography.h3}>Floating buttons</Text>
        <View style={styles.row}>
          <Fab
            label="Add"
            icon={
              <Plus
                size={26}
                color={colors.onPrimary}
                strokeWidth={size.iconStroke}
              />
            }
          />
          <Fab
            label="Write a Note"
            extended
            icon={
              <Pencil
                size={22}
                color={colors.onPrimary}
                strokeWidth={size.iconStroke}
              />
            }
          />
        </View>

        <Text style={typography.h3}>Skeleton</Text>
        <Card>
          <View style={styles.skeletonGroup}>
            <Skeleton width="60%" height={18} />
            <Skeleton width="40%" height={14} />
          </View>
        </Card>

        <Text style={typography.h3}>State views</Text>
        <StateView
          icon={
            <CloudOff
              size={40}
              color={colors.heading}
              strokeWidth={size.iconStroke}
            />
          }
          title="We couldn't load your memories"
          message="Please check your connection and try again."
          actionLabel="Try again"
        />
        <StateView
          icon={
            <ImageIcon
              size={40}
              color={colors.heading}
              strokeWidth={size.iconStroke}
            />
          }
          title="We couldn't open your world"
          message="Please check your connection and try again. Your memories are still safe."
          actionLabel="Try again"
          secondaryLabel="Back to login"
        />

        <Text style={typography.h3}>Chat bubbles</Text>
        <Bubble text="Good morning. Did you sleep well?" time="09:12" />
        <Bubble
          me
          text="Like a baby. I dreamed about the beach."
          time="09:14"
        />

        <Text style={typography.h3}>Bottom sheet</Text>
        <Button
          label="Open sheet"
          variant="secondary"
          block
          onPress={() => setSheetOpen(true)}
        />
      </ScrollView>

      <BottomSheet
        visible={sheetOpen}
        title="New wish"
        onClose={() => setSheetOpen(false)}
      >
        <TextField label="Our wish" placeholder="Watch the sunrise together" />
        <View style={styles.row}>
          {CATEGORIES.map((item) => (
            <Chip
              key={item}
              label={item}
              tone="inset"
              selected={item === category}
              onPress={() => setCategory(item)}
            />
          ))}
        </View>
        <TextField
          label="Notes"
          optional
          multiline
          placeholder="Add a detail, a place, or a date idea…"
        />
        <Button
          label="Add to wishlist"
          block
          onPress={() => setSheetOpen(false)}
        />
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: space.xl, gap: space.lg, paddingBottom: space.xxxl },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: space.sm,
  },
  skeletonGroup: { gap: space.sm },
});
