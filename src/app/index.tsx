import { evaluate } from "mathjs";
import { useState } from "react";
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    Alert
} from "react-native";

export default function Index() {
  const [display, setDisplay] = useState("0");

    const buttons = [
        ["AC", "DEL", "%", "÷"],
        ["7", "8", "9", "×"],
        ["4", "5", "6", "-"],
        ["1", "2", "3", "+"],
        ["00", "0", ".", "="],
    ];


    function handlePress(button: string) {
        if (button === "AC") {
            setDisplay("0");
        }
        else if (button === "DEL") {
            setDisplay(previous => previous.slice(0, -1) || "0");
        }
        else if (button === "=") {
            setDisplay(calculate(display));
        }
        else {
            setDisplay(previous =>
                previous === "0" || previous === "Error"
                    ? button
                    : previous + button
            );
        }
    }

    return (
        <View style={styles.container}>
          <Text style={styles.display}>{display}</Text>
            {buttons.map((row, index) => (
                <View key={index} style={styles.row}>
                    {row.map((button) => (
                        <Pressable
                            key={button}
                            style={styles.button}
                            onPress={() => handlePress(button)}
                        >
                            <Text style={styles.text}>
                                {button}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            ))}
        </View>
    );
}

function calculate(expression: string): string {
    const formatted = expression
        .replace(/×/g, "*")
        .replace(/÷/g, "/");

    try {
        const test = evaluate("7*7+1");
        const result = evaluate(formatted);

        Alert.alert(
            "Debug",
            `Expression: ${formatted}
            Test: ${test}
            Result: ${result}
            Type: ${typeof result}`
        );

        return Number.isFinite(result)
            ? String(result)
            : "Error";

    } catch (error) {
        Alert.alert(
            "Calculation error",
            `Expression: ${formatted}\nError: ${String(error)}`
        );

        return "Error";
    }
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        gap: 10,
    },
    container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    flexDirection: "column",
    gap: 10,
    },
    button: {
        width: 80,
        height: 80,
        backgroundColor: "#333333",
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        color: "white",
        fontSize: 30,
    },
    display: {
    color: "white",
    fontSize: 50,
    textAlign: "right",
    width: 350,
    padding: 15,
    marginBottom: 20,
    },
});
