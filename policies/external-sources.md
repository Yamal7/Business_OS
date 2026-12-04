# Polityka zewnętrznych źródeł

- Skill zewnętrzny jest ładowany tylko jeśli jest w `registry/external-skills.json` i ma status `trusted`.
- Pin do konkretnego ref (tag/commit) + checksum.
- Izolacja: brak dostępu do sekretów i danych biznesu poza dozwolonymi uprawnieniami.
- Obowiązkowa ewaluacja przed zmianą statusu na trusted.
- Agent nie może sam dodawać nowych źródeł.
