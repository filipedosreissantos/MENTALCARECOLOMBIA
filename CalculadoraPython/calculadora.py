import tkinter as tk

class Calculadora:
    def __init__(self):
        self.janela = tk.Tk()
        self.janela.title("Calculadora")
        self.janela.geometry("380x560")
        self.janela.resizable(False, False)
        self.janela.configure(bg="#1e1e2e")

        self.expressao = ""
        self.texto_display = tk.StringVar(value="0")

        self._criar_display()
        self._criar_botoes()

    def _criar_display(self):
        frame_display = tk.Frame(self.janela, bg="#1e1e2e", height=120)
        frame_display.pack(fill="x", padx=20, pady=(30, 10))
        frame_display.pack_propagate(False)

        display = tk.Label(
            frame_display,
            textvariable=self.texto_display,
            font=("Segoe UI", 40, "bold"),
            fg="#cdd6f4",
            bg="#1e1e2e",
            anchor="e",
        )
        display.pack(fill="both", expand=True)

    def _criar_botoes(self):
        frame_botoes = tk.Frame(self.janela, bg="#1e1e2e")
        frame_botoes.pack(fill="both", expand=True, padx=20, pady=(0, 20))

        layout = [
            ("C",  0, 0, "#f38ba8", "#1e1e2e"),
            ("⌫",  0, 1, "#f38ba8", "#1e1e2e"),
            ("%",  0, 2, "#a6adc8", "#1e1e2e"),
            ("÷",  0, 3, "#fab387", "#1e1e2e"),
            ("7",  1, 0, "#cdd6f4", "#313244"),
            ("8",  1, 1, "#cdd6f4", "#313244"),
            ("9",  1, 2, "#cdd6f4", "#313244"),
            ("×",  1, 3, "#fab387", "#1e1e2e"),
            ("4",  2, 0, "#cdd6f4", "#313244"),
            ("5",  2, 1, "#cdd6f4", "#313244"),
            ("6",  2, 2, "#cdd6f4", "#313244"),
            ("−",  2, 3, "#fab387", "#1e1e2e"),
            ("1",  3, 0, "#cdd6f4", "#313244"),
            ("2",  3, 1, "#cdd6f4", "#313244"),
            ("3",  3, 2, "#cdd6f4", "#313244"),
            ("+",  3, 3, "#fab387", "#1e1e2e"),
            ("±",  4, 0, "#cdd6f4", "#313244"),
            ("0",  4, 1, "#cdd6f4", "#313244"),
            (".",  4, 2, "#cdd6f4", "#313244"),
            ("=",  4, 3, "#a6e3a1", "#1e1e2e"),
        ]

        for i in range(5):
            frame_botoes.rowconfigure(i, weight=1)
        for j in range(4):
            frame_botoes.columnconfigure(j, weight=1)

        for texto, linha, col, fg, bg in layout:
            btn = tk.Button(
                frame_botoes,
                text=texto,
                font=("Segoe UI", 22, "bold"),
                fg=fg,
                bg=bg,
                activeforeground=fg,
                activebackground="#45475a",
                bd=0,
                relief="flat",
                cursor="hand2",
                command=lambda t=texto: self._ao_clicar(t),
            )
            btn.grid(row=linha, column=col, padx=4, pady=4, sticky="nsew")
            btn.bind("<Enter>", lambda e, b=btn: b.config(bg="#45475a"))
            btn.bind("<Leave>", lambda e, b=btn, orig=bg: b.config(bg=orig))

    def _ao_clicar(self, texto):
        if texto == "C":
            self.expressao = ""
            self.texto_display.set("0")
        elif texto == "⌫":
            self.expressao = self.expressao[:-1]
            self.texto_display.set(self.expressao if self.expressao else "0")
        elif texto == "±":
            if self.expressao and self.expressao[0] == "-":
                self.expressao = self.expressao[1:]
            elif self.expressao:
                self.expressao = "-" + self.expressao
            self.texto_display.set(self.expressao if self.expressao else "0")
        elif texto == "=":
            self._calcular()
        elif texto in ("÷", "×", "−", "+", "%"):
            mapa = {"÷": "/", "×": "*", "−": "-", "+": "+", "%": "%"}
            self.expressao += mapa[texto]
            self.texto_display.set(self.expressao)
        else:
            self.expressao += texto
            self.texto_display.set(self.expressao)

    def _calcular(self):
        try:
            resultado = eval(self.expressao)
            if isinstance(resultado, float) and resultado == int(resultado):
                resultado = int(resultado)
            self.expressao = str(resultado)
            self.texto_display.set(self.expressao)
        except ZeroDivisionError:
            self.expressao = ""
            self.texto_display.set("Erro: ÷ por 0")
        except Exception:
            self.expressao = ""
            self.texto_display.set("Erro")

    def executar(self):
        self.janela.mainloop()


if __name__ == "__main__":
    Calculadora().executar()
