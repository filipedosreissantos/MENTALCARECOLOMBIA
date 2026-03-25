package com.calculator;

import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.scene.control.Button;
import javafx.scene.control.Label;

public class CalculatorController {

    @FXML private Label displayLabel;
    @FXML private Label historyLabel;

    private String display = "0";
    private double firstOperand = 0;
    private String pendingOp = "";
    private boolean expectingNewNumber = true;

    // ── Digit / decimal point ─────────────────────────────────────────────
    @FXML
    private void onDigit(ActionEvent e) {
        String digit = ((Button) e.getSource()).getText();

        if (expectingNewNumber) {
            display = digit.equals(".") ? "0." : digit;
            expectingNewNumber = false;
        } else {
            if (digit.equals(".") && display.contains(".")) return;
            if (digit.equals(".")) {
                display += ".";
            } else if (display.equals("0")) {
                display = digit;
            } else {
                display += digit;
            }
        }

        displayLabel.setText(display);
    }

    // ── Operator (+, −, ÷) ────────────────────────────────────────────────
    @FXML
    private void onOperator(ActionEvent e) {
        String op = ((Button) e.getSource()).getText();

        if (!pendingOp.isEmpty() && !expectingNewNumber) {
            // Chain: evaluate the pending operation before registering the new one
            double rhs = parseDisplay();
            double result = compute(firstOperand, pendingOp, rhs);
            if (Double.isNaN(result)) return;
            firstOperand = result;
            display = format(result);
            displayLabel.setText(display);
        } else {
            firstOperand = parseDisplay();
        }

        pendingOp = op;
        historyLabel.setText(format(firstOperand) + "  " + op);
        expectingNewNumber = true;
    }

    // ── Equals ────────────────────────────────────────────────────────────
    @FXML
    private void onEquals() {
        if (pendingOp.isEmpty()) return;

        double rhs = expectingNewNumber ? firstOperand : parseDisplay();
        double result = compute(firstOperand, pendingOp, rhs);
        if (Double.isNaN(result)) {
            pendingOp = "";
            return;
        }

        historyLabel.setText(format(firstOperand) + "  " + pendingOp + "  " + format(rhs) + "  =");
        display = format(result);
        displayLabel.setText(display);
        firstOperand = result;
        pendingOp = "";
        expectingNewNumber = true;
    }

    // ── Clear (AC) ────────────────────────────────────────────────────────
    @FXML
    private void onClear() {
        display = "0";
        firstOperand = 0;
        pendingOp = "";
        expectingNewNumber = true;
        displayLabel.setText("0");
        historyLabel.setText("");
    }

    // ── Backspace ─────────────────────────────────────────────────────────
    @FXML
    private void onBackspace() {
        if (expectingNewNumber) return;
        if (display.length() <= 1 || (display.startsWith("-") && display.length() == 2)) {
            display = "0";
            expectingNewNumber = true;
        } else {
            display = display.substring(0, display.length() - 1);
            if (display.endsWith(".")) {
                display = display.substring(0, display.length() - 1);
            }
        }
        displayLabel.setText(display);
    }

    // ── Toggle sign ───────────────────────────────────────────────────────
    @FXML
    private void onToggleSign() {
        if (expectingNewNumber || display.equals("0")) return;
        display = display.startsWith("-") ? display.substring(1) : "-" + display;
        displayLabel.setText(display);
    }

    // ── Core arithmetic ───────────────────────────────────────────────────
    private double compute(double a, String op, double b) {
        return switch (op) {
            case "+" -> a + b;
            case "−" -> a - b;
            case "÷" -> {
                if (b == 0) {
                    displayLabel.setText("Erro");
                    historyLabel.setText("");
                    display = "0";
                    expectingNewNumber = true;
                    yield Double.NaN;
                }
                yield a / b;
            }
            default -> b;
        };
    }

    // ── Helpers ───────────────────────────────────────────────────────────
    private double parseDisplay() {
        try {
            return Double.parseDouble(display);
        } catch (NumberFormatException ignored) {
            return 0;
        }
    }

    private String format(double v) {
        if (Double.isNaN(v))      return "Erro";
        if (Double.isInfinite(v)) return v > 0 ? "∞" : "-∞";
        if (v == Math.floor(v) && !Double.isInfinite(v) && Math.abs(v) < 1e15) {
            return String.valueOf((long) v);
        }
        // Trim trailing zeros after decimal point
        String s = String.format("%.10f", v).replaceAll("0+$", "");
        if (s.endsWith(".")) s = s.substring(0, s.length() - 1);
        return s;
    }
}
