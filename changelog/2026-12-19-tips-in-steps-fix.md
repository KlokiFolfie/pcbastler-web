# Oprava vysvetlivky v krokoch "Ako to prebieha"

- Pravidlo `.steps li span` štýlovalo každý `span` v kroku ako žltý pásik, takže slovo "teplovodivá pasta" aj jeho bublina skočili na vrch kroku. Pravidlá (vrátane `:not(.is-lit)` a prechodu) sú zúžené na priamy potomok `.steps li > span`.
- Bublina na tmavom pozadí má tenký svetlý okraj, aby sa neslievala so sekciou.
