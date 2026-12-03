"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";

export function Lineage() {
  const [selected, setSelected] = useState(site.kungFu.lineage.length - 1);
  const reduce = useReducedMotion();
  const names = site.kungFu.lineage;
  return (
    <div>
      <div className="lineage-track" aria-label="Sequência da linhagem conforme apresentada pelo professor">
        {names.map((name, index) => <motion.button key={name} className="lineage-node" type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} initial={false} whileInView={reduce ? undefined : { opacity: 1 }} viewport={{ once: true }} transition={{ delay: reduce ? 0 : index * 0.045, duration: 0.28 }} style={reduce ? undefined : { opacity: 0 }}>
          <span className="lineage-dot" aria-hidden="true" /><small>{String(index + 1).padStart(2, "0")}</small><strong>{name}</strong>
        </motion.button>)}
      </div>
      <div className="lineage-detail" aria-live="polite"><strong>{names[selected]}</strong><p>{selected === names.length - 1 ? "Professor Diego Feng. Esta é a sequência de transmissão marcial apresentada pelo próprio professor." : `Posição ${selected + 1} na sequência de linhagem apresentada pelo professor Diego Feng; não se atribuem datas ou informações adicionais aqui.`}</p></div>
      <p className="dark-copy" style={{ fontSize: 11, marginTop: 18 }}>A árvore reproduz a tradição de linhagem descrita pelo professor no site original. A sequência é apresentada como transmissão tradicional e não acrescenta datas nem afirmações biográficas não verificadas.</p>
    </div>
  );
}
