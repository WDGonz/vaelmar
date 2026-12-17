/* Enciclopedia de Vael'mar: contenido.
   Sintaxis del cuerpo: párrafos separados por línea en blanco, "## " subtítulo,
   [[id]] o [[id|texto]] enlace interno, **negrita**, y "!! " al inicio de un
   párrafo para un secreto que el lector revela con un clic. */
window.VAEL={
cats:[
 {id:'dioses',n:'Dioses',d:'El panteón de Vael\'mar: dos primordiales, un culpable y tres hijos de la muerte de Kor.'},
 {id:'regiones',n:'Regiones',d:'Las siete partes del archipiélago, cada una hecha de un fragmento del titán.'},
 {id:'lugares',n:'Lugares',d:'Sitios con nombre y con leyenda, de los acantilados de la cabeza a los pies de sal.'},
 {id:'pueblos',n:'Pueblos',d:'Los descendientes de las chispas y el dios al que cada uno le debe la vida.'},
 {id:'personajes',n:'Personajes',d:'Protagonistas del presente y figuras de la historia.'},
 {id:'historia',n:'Historia',d:'Las cuatro eras y los hechos que cambiaron el mundo.'},
 {id:'reliquias',n:'Reliquias',d:'Objetos que sobrevivieron a su tiempo y todavía pesan sobre el presente.'},
 {id:'criaturas',n:'Criaturas',d:'Los animales que nacieron del cuerpo del titán y de las lágrimas de la diosa.'},
 {id:'conceptos',n:'Conceptos',d:'Costumbres, medidas del tiempo y fuerzas que ordenan la vida en el archipiélago.'}
],
arts:[
/* ================= DIOSES ================= */
{id:'ondria',t:'Ondria',c:'dioses',col:'#4fc1b5',s:'La Madre que Llora, diosa del mar, del duelo y de la memoria.',
info:[['Título','La Madre que Llora'],['Dominio','Mar, duelo, memoria'],['Origen','Primordial'],['Símbolo','Lágrima en espiral'],['Región','[[mar]] y [[dedos]]'],['Pueblo devoto','[[garfios]]']],
body:`Ondria es el mar sin orillas que existía antes que todo lo demás. Durante una era sin tiempo envolvió al titán [[kor]] y lo amó, hasta que [[thaal]] lo partió de un golpe.

## El Llanto
Lloró cien años sobre el cadáver. De las lágrimas que cayeron sobre piedra húmeda nació [[ilun]]; de las que se secaron al sol nació [[sareth]]. Cuando se le agotaron las lágrimas, el corazón de Kor volvió a latir: así terminó la [[era-llanto]].

## Carácter
Es protectora y rencorosa. Odia a Thaal y lo mantiene atado al cielo con las [[cadenas-espuma]]. Cuando el rey [[rey-orvane]] intentó robar el corazón de Kor, subió la marea en una sola noche y hundió su ciudad: el [[hundimiento]].

## Culto
Los [[garfios]] le rezan antes de salir a pescar y ponen una gota de agua de mar en los ojos de sus muertos para que ella los reconozca. El [[faro]] brilla cuando está triste.`},

{id:'kor',t:'Kor',c:'dioses',col:'#ff7a4d',s:'El Titán Dormido, de piedra y fuego, cuyo cuerpo partido forma el archipiélago.',
info:[['Título','El Titán Dormido'],['Dominio','Piedra, fuego, permanencia'],['Origen','Primordial'],['Símbolo','Corazón de basalto con una grieta'],['Región','[[corazon]]'],['Latidos por día','9 (en 312 d.H.)']],
body:`Kor subió desde el abismo, un titán de piedra con un corazón de fuego. Ondria lo envolvió y durante la [[era-abrazo]] fueron uno solo: el mar y la piedra.

## La muerte que no terminó
[[thaal]] lo partió de la cabeza al pecho mientras dormía. Kor cayó de bruces y su cuerpo se rompió en las siete [[cat-regiones|regiones]] del archipiélago: la cabeza es la [[corona]], el pecho es el [[corazon]], la mano derecha son [[dedos|Los Dedos]] y los pies se hundieron en las [[salinas]].

Su corazón sigue latiendo bajo la [[cumbre]], cada vez más lento. De su primera chispa nació [[meriwen]], y de las siguientes, los humanos.

## El latido que se apaga
Los [[custodios]] anotan sus latidos desde la [[primera-vigilia]]. Hace trescientos años latía doce veces por día; hoy late nueve. Según las [[tablillas]] de [[teyo]], dejará de latir en unos cuarenta años. Ver [[latido]].`},

{id:'thaal',t:'Thaal',c:'dioses',col:'#9aa7ad',av:'thaal',s:'El Viento Encadenado, que mató a Kor por celos y espera que alguien rompa su última cadena.',
info:[['Título','El Viento Encadenado'],['Dominio','Tormenta, celos, ambición'],['Origen','Primordial'],['Símbolo','Tres cortes paralelos'],['Región','[[corona]]'],['Quiere','Que alguien rompa su última cadena']],
body:`Thaal es el viento. Amaba a [[ondria]] y no soportaba verla abrazada a [[kor]], así que afiló una tormenta hasta convertirla en una hoja y partió al titán mientras dormía: el [[golpe-thaal]].

## El castigo
Ondria lo ató al cielo con las [[cadenas-espuma]]. Desde entonces solo puede tocar la tierra en invierno, durante la [[estacion-thaal]], cuando tira de sus cadenas y las tormentas golpean la [[corona]].

## Lo que trama
Desde las nubes susurra a los humanos ambiciosos, porque necesita que alguien rompa el último eslabón. Los [[orvanos]] le rezan en secreto. En el [[observatorio]] cuentan que cada invierno queda un eslabón menos.

La hoja con que mató a Kor se partió en tres; los fragmentos todavía andan por el mundo. Ver [[hoja-thaal]].`},

{id:'ilun',t:'Ilun',c:'dioses',col:'#6fa06a',s:'El Susurrante, dios del bosque, de los secretos y de los recuerdos.',
info:[['Título','El Susurrante'],['Dominio','Bosque, secretos, recuerdos'],['Origen','Lágrimas de Ondria caídas en piedra húmeda'],['Símbolo','Hoja con un ojo cerrado'],['Región','[[bosque]]'],['Pueblo devoto','[[oyentes]]']],
body:`Ilun nació de las lágrimas de [[ondria]] que cayeron sobre la piedra húmeda del hombro de [[kor]] y echaron raíces. Es el bosque entero: cada árbol guarda lo que oyó.

## Memoria del mundo
Nada de lo que pasa cerca de un árbol se pierde. El [[arbol]] recuerda el instante exacto del [[golpe-thaal]]. Por eso Ilun es el dios más temido por quienes tienen algo que ocultar.

## Su hermana
Ilun y [[sareth]] no se hablan: él guarda todo recuerdo y ella los borra. Los [[oyentes]] dicen que el [[rio-callado]] marca la frontera de su pelea.`},

{id:'sareth',t:'Sareth',c:'dioses',col:'#e9e4d6',s:'La Señora del Olvido, diosa de la sal y de la muerte, que cobra un recuerdo a cada viajero.',
info:[['Título','La Señora del Olvido'],['Dominio','Sal, muerte, olvido'],['Origen','Lágrimas de Ondria secadas al sol'],['Símbolo','Cristal de sal hexagonal'],['Región','[[salinas]]'],['Servidora','[[voz-sareth]]']],
body:`Sareth nació de las lágrimas de [[ondria]] que cayeron sobre la piedra caliente y se secaron al sol. Donde ella pasa queda sal, y donde hay sal, los recuerdos se borran.

## La Puerta
Vive más allá de la [[puerta]], en el desierto blanco de las [[salinas]]. Quien quiere cruzar debe entregar un recuerdo, y ella elige cuál. Su servidora, la [[voz-sareth]], cobra el peaje.

## Señora de los muertos
Los muertos caminan hacia el sur hasta el [[espejo]], donde se disuelven en su reflejo. Para los [[peregrinos]], Sareth no es cruel: es la única que puede quitar una pena.`},

{id:'meriwen',t:'Meriwen',c:'dioses',col:'#ffb070',s:'La Brasa, diosa del fuego del hogar y de los oficios, nacida de la primera chispa del corazón de Kor.',
info:[['Título','La Brasa'],['Dominio','Fuego del hogar, oficios, humanos'],['Origen','Primera chispa del corazón de Kor'],['Símbolo','Llama dentro de un círculo'],['Lugar sagrado','[[templo]]'],['Pueblo devoto','[[custodios]]']],
body:`Cuando [[ondria]] agotó sus lágrimas, el corazón de [[kor]] volvió a latir. De su primera chispa nació Meriwen; de las siguientes, los humanos. Ese momento se llama el [[primer-latido]].

## Madre de los oficios
Meriwen enseñó a los primeros humanos a encender fuego, a forjar y a cocinar. Encendió la [[llama-primera]], que los [[custodios]] mantienen viva en el [[templo]].

## Su miedo
Es la única diosa que todavía visita a Kor. Sabe que si el latido se apaga, ella se apagará también.

!! Meriwen guarda un secreto que la avergüenza: antes de nacer, cuando aún era una chispa encerrada en el pecho del titán, avivó el fuego de Kor hasta agrietar su piedra. Por esa grieta entró la hoja de [[thaal]]. La segunda figura que recuerda el [[arbol]] junto al asesino era ella.`},

/* ================= REGIONES ================= */
{id:'corona',t:'La Corona Rota',c:'regiones',col:'#8a9099',reg:'corona',x:0,z:-58,map:'region-corona',s:'La cabeza de Kor: acantilados negros partidos por la Hendidura y castigados por tormentas.',
info:[['Parte de Kor','Cabeza'],['Deidad','[[thaal]]'],['Paisaje','Acantilados negros partidos por un canal'],['Clima','Tormentas constantes y niebla'],['Lugares','[[hendidura]], [[ojo]], [[observatorio]]']],
body:`La Corona Rota es la isla del norte, la cabeza del titán. Es la tierra más alta del archipiélago después de la [[cumbre]] y la única donde la tormenta nunca termina del todo.

## La herida
La parte el canal de la [[hendidura]], la herida del [[golpe-thaal]]. En lo alto de los acantilados descansa el [[ojo]], un lago que nunca se mueve.

## Vida
Casi nadie vive aquí. Los únicos habitantes estables fueron los astrónomos del [[observatorio]], que contaban los eslabones de las [[cadenas-espuma]]. En invierno, durante la [[estacion-thaal]], ni siquiera ellos se quedan.`},

{id:'bosque',t:'El Bosque de los Susurros',c:'regiones',col:'#6fa06a',reg:'bosque',x:-62,z:-29,map:'region-bosque',s:'El hombro y el brazo izquierdo de Kor, cubiertos por árboles de corteza plateada que recuerdan todo.',
info:[['Parte de Kor','Hombro y brazo izquierdo'],['Deidad','[[ilun]]'],['Paisaje','Árboles de corteza plateada sobre roca húmeda'],['Clima','Lluvia fina, templado'],['Lugares','[[arbol]], [[claro]], [[rio-callado]]'],['Pueblo','[[oyentes]]']],
body:`El bosque nació de las lágrimas de [[ondria]] que cayeron sobre la piedra húmeda. Sus árboles tienen la corteza plateada y hojas de un verde que brilla de noche, iluminado por los [[susurradores]].

## Un bosque que escucha
Cada árbol guarda lo que oyó. Por eso los [[oyentes]] caminan en silencio y nunca hablan entre los troncos (ver [[voto-silencio]]). En el centro crece el [[arbol]], el más antiguo, que recuerda el [[golpe-thaal]].

## Peligros
Los forasteros que hablan en el [[claro]] escuchan sus propias palabras repetidas durante años. Algunos enloquecieron.`},

{id:'corazon',t:'El Corazón de Kor',c:'regiones',col:'#ff7a4d',reg:'corazon',x:0,z:-7,map:'region-corazon',s:'El pecho del titán: un volcán que late, lagos de basalto y el templo de la llama primera.',
info:[['Parte de Kor','Pecho'],['Deidad','[[kor]] y [[meriwen]]'],['Paisaje','Volcán central, lagos de basalto, ríos de lava'],['Clima','Cálido, con ceniza en el aire'],['Lugares','[[cumbre]], [[lagos]], [[templo]]'],['Pueblo','[[custodios]]']],
body:`El Corazón es la isla central, el pecho de [[kor]]. Bajo su volcán sigue latiendo el corazón del titán: la lava del cráter sube y baja con cada [[latido]].

## Tierra de fuego
Las laderas son de basalto negro y la ceniza cae como nieve fina. Los ríos de lava bajan lentos hasta los [[lagos]]. Entre las rocas tibias duermen los [[lobos-ceniza]].

## El templo
En la ladera sur, los [[custodios]] guardan el [[templo]] y la [[llama-primera]]. Desde la [[primera-vigilia]] cuentan los latidos cada amanecer.`},

{id:'dedos',t:'Los Dedos',c:'regiones',col:'#c9a46a',reg:'dedos',x:66,z:-10,map:'region-dedos',s:'La mano derecha de Kor: cinco penínsulas de roca con calas y aldeas de pescadores.',
info:[['Parte de Kor','Mano derecha'],['Deidad','[[ondria]]'],['Paisaje','Cinco penínsulas rocosas con calas'],['Clima','Ventoso y salado'],['Lugares','[[garfio]], [[nudillo]], [[faro]]'],['Pueblo','[[garfios]]']],
body:`La mano derecha de [[kor]] quedó extendida hacia el mar abierto, como si el titán hubiera intentado agarrarse al caer. La palma es una isla baja y los cinco dedos son penínsulas largas de roca.

## Tierra de pescadores
Es la región más poblada. Los [[garfios]] viven en [[garfio|Puerto Garfio]], sobre la palma, y en aldeas como [[nudillo]]. En la punta del dedo más largo se levanta el [[faro]].

## Historia
Aquí desembarcó [[lisse]] con la primera red, durante la [[separacion-pueblos]]. En el [[ano-ceniza]] la ceniza del volcán cubrió las calas durante toda una estación.`},

{id:'bahia',t:'La Bahía de Orvane',c:'regiones',col:'#8e8a58',reg:'bahia',x:-59,z:25,map:'region-bahia',s:'El costado izquierdo de Kor: una bahía de aguas verdes donde yace la ciudad hundida de Orvane.',
info:[['Parte de Kor','Costado izquierdo'],['Deidad','Ninguna: tierra maldita'],['Paisaje','Bahía de aguas verdes con una ciudad hundida'],['Clima','Calmo, de aguas turbias'],['Lugares','[[torre]], [[muelle]]'],['Pueblo','[[orvanos]] (antes)']],
body:`La bahía ocupa el costado del titán. Antes del [[hundimiento]] fue la ciudad más grande del archipiélago, capital de los [[orvanos]] y del rey [[rey-orvane]].

## La ciudad bajo el agua
En una sola noche, [[ondria]] subió la marea y la ciudad desapareció. Hoy solo asoma la punta de la [[torre]]. En las noches sin luna se oyen campanas bajo el agua, y los marineros evitan el [[muelle]].

## Tierra sin dios
Ningún dios reclama la bahía. Los [[garfios]] no pescan en ella y desde la [[guerra-redes]] los Orvanos solo pueden bucear, nunca tener barcos propios. Sus aguas están habitadas por los [[ahogados]].`},

{id:'salinas',t:'Las Salinas del Olvido',c:'regiones',col:'#e9e4d6',reg:'salinas',x:6,z:52,map:'region-salinas',s:'Las piernas y los pies de Kor: un desierto de sal blanca donde los recuerdos se borran.',
info:[['Parte de Kor','Piernas y pies'],['Deidad','[[sareth]]'],['Paisaje','Desierto de sal blanca, llano y cegador'],['Clima','Seco: calor de día, helado de noche'],['Lugares','[[puerta]], [[camino]], [[espejo]]']],
body:`Las Salinas se formaron con las lágrimas de [[ondria]] que se secaron al sol. Son llanas, blancas y tan luminosas que de día hay que cruzarlas con los ojos vendados.

## El país del olvido
La sal borra los recuerdos. Quien pasa demasiado tiempo aquí empieza a olvidar nombres y caras. Por eso los [[peregrinos]] vienen a propósito: cruzan la [[puerta]] y recorren el [[camino]] para dejar una pena.

## Los muertos
Hacia el sur, los muertos caminan hasta el [[espejo]]. Sobre la sal vuelan las [[garzas-sal]].`},

{id:'mar',t:'El Mar de las Lágrimas',c:'regiones',col:'#4fc1b5',reg:'mar',x:34,z:16,map:'region-mar',s:'El mar interior que rodea los fragmentos de Kor: las lágrimas de Ondria.',
info:[['Parte de Kor','Lo que rodea al cuerpo'],['Deidad','[[ondria]]'],['Paisaje','Mar interior turquesa, poco profundo, con arrecifes'],['Clima','Calmo, salvo en invierno'],['Lugares','[[islote]], [[arrecife-voces]]']],
body:`El mar interior conecta todas las islas. Es poco profundo y turquesa, y en los días calmos se ve el fondo de arena. Es agua de lágrimas, y como todas las [[lagrimas]], recuerda.

## Navegación
Los [[garfios]] lo cruzan en barcas de vela triangular. Es calmo casi todo el año, salvo en la [[estacion-thaal]], cuando las tormentas lo vuelven gris.

## Lo que vive en él
En sus aguas cantan las [[ballenas-cantoras]]. En el centro está el [[islote]], donde cayó la última lágrima, y al oeste el [[arrecife-voces]].`},

/* ================= LUGARES ================= */
{id:'hendidura',t:'La Hendidura',c:'lugares',col:'#8a9099',reg:'corona',x:14,z:-58,map:'lugar-hendidura',s:'El canal que parte la cabeza de Kor: la herida del golpe de Thaal.',
info:[['Región','[[corona]]'],['Existe desde','La [[era-llanto]]'],['Relacionado','[[golpe-thaal]], [[hoja-thaal]]']],
body:`El canal que parte la cabeza de Kor es la herida del [[golpe-thaal]]. Es estrecho, profundo y sus paredes son de roca negra pulida.

Los marineros dicen que en las noches de invierno el agua del canal corre hacia arriba, como si la herida quisiera cerrarse.

En el fondo, según la tradición, quedó uno de los tres fragmentos de la [[hoja-thaal]]. Es la última parada de la ruta de [[nimae]].`},

{id:'ojo',t:'El Ojo de Kor',c:'lugares',col:'#8a9099',reg:'corona',x:-14,z:-61,map:'lugar-ojo',s:'Un lago redondo en lo alto de los acantilados, siempre quieto aunque arrecie la tormenta.',
info:[['Región','[[corona]]'],['Existe desde','La [[era-abrazo]]']],
body:`Un lago redondo en lo alto de los acantilados, siempre quieto aunque arrecie la tormenta. Es el único lugar del archipiélago que ya existía cuando [[kor]] estaba entero: era su ojo.

Quien mira su fondo ve a Kor soñando, pero nadie recuerda después qué soñaba. Los [[oyentes]] sospechan que [[sareth]] se lleva ese recuerdo.`},

{id:'observatorio',t:'El Observatorio de las Cadenas',c:'lugares',col:'#8a9099',reg:'corona',x:-25,z:-55,map:'lugar-observatorio',s:'La torre de piedra donde se cuentan los eslabones que atan a Thaal.',
info:[['Región','[[corona]]'],['Construido en','La [[era-chispas]]'],['Relacionado','[[cadenas-espuma]], [[estacion-thaal]]']],
body:`Una torre de piedra donde los antiguos contaban los eslabones de espuma que atan a [[thaal]]. Desde su terraza se ve la cadena subir hacia las nubes.

Según sus registros, cada invierno hay un eslabón menos. En 312 d.H. quedan cuarenta y uno. Ver [[cadenas-espuma]].`},

{id:'arbol',t:'El Árbol Primero',c:'lugares',col:'#6fa06a',reg:'bosque',x:-74,z:-30,map:'lugar-arbol',s:'El árbol más antiguo del bosque, nacido de la primera lágrima de Ondria.',
info:[['Región','[[bosque]]'],['Existe desde','La [[era-llanto]]'],['Guardiana','[[ilse]]']],
body:`Nació de la primera lágrima de [[ondria]] y recuerda el instante exacto de la [[hendidura]]. Su tronco es doble y retorcido, y a su alrededor flotan motas de luz que los [[oyentes]] llaman recuerdos.

Los Oyentes saben que en ese recuerdo hay una segunda figura junto a [[thaal]], pero nunca dijeron quién era.

!! La segunda figura es [[meriwen]], que todavía era una chispa dentro del pecho de Kor.`},

{id:'claro',t:'El Claro del Eco',c:'lugares',col:'#6fa06a',reg:'bosque',x:-50,z:-24,map:'lugar-claro',s:'Un claro donde lo que se dice en voz alta se repite durante cien años.',
info:[['Región','[[bosque]]'],['Relacionado','[[voto-silencio]], [[sefa]]']],
body:`Lo que se dice en voz alta en este claro se repite durante cien años. Por eso los [[oyentes]] solo entran en silencio, y los enamorados van a jurarse amor.

Aquí habló [[sefa]] antes de fundar el [[voto-silencio]]. Dicen que todavía, de madrugada, se oye la última frase que dijo un rey de los [[orvanos]] que vino a pedir ayuda.`},

{id:'rio-callado',t:'El Río Callado',c:'lugares',col:'#6fa06a',reg:'bosque',x:-40,z:-34,s:'Un río del bosque que no hace ningún ruido: la frontera entre Ilun y Sareth.',
info:[['Región','[[bosque]]'],['En el mapa','Todavía no']],
body:`El Río Callado baja desde el hombro de Kor hasta el mar sin hacer ningún ruido. Ni el agua sobre las piedras ni las ranas: nada se oye en sus orillas.

Los [[oyentes]] dicen que es la frontera entre [[ilun]], que lo recuerda todo, y [[sareth]], que lo borra todo. Quien cruza el río a pie olvida la última palabra que dijo.`},

{id:'cumbre',t:'La Cumbre del Latido',c:'lugares',col:'#ff7a4d',reg:'corazon',x:0,z:-7,map:'lugar-cumbre',s:'El cráter donde la lava sube y baja con el ritmo del corazón del titán.',
info:[['Región','[[corazon]]'],['Existe desde','La [[era-abrazo]]'],['Relacionado','[[latido]], [[kor]]']],
body:`En el cráter, la lava sube y baja con el ritmo del corazón del titán. Hace trescientos años latía doce veces por día; hoy late nueve.

Es el punto más alto del archipiélago. Los [[custodios]] suben cada amanecer a contar los latidos y anotarlos en las [[tablillas]].`},

{id:'lagos',t:'Los Lagos Negros',c:'lugares',col:'#ff7a4d',reg:'corazon',x:-18,z:-6,map:'lugar-lagos',s:'Dos lagos de basalto en la ladera de poniente, recorridos por un hilo de brasa en cada latido.',
info:[['Región','[[corazon]]'],['Existe desde','La [[era-llanto]]']],
body:`En la ladera de poniente, la lava se enfría en dos lagos de basalto negro. Cada vez que late [[kor]], un hilo de brasa recorre sus orillas.

Los [[lobos-ceniza]] beben de sus bordes tibios. Los herreros de los [[custodios]] sacan de aquí el basalto de las [[tablillas]].`},

{id:'templo',t:'El Templo de la Brasa',c:'lugares',col:'#ff7a4d',reg:'corazon',x:13,z:5,map:'lugar-templo',s:'El templo excavado en la ladera que guarda la llama primera de Meriwen.',
info:[['Región','[[corazon]]'],['Construido en','La [[era-chispas]]'],['Guardianes','[[custodios]]'],['Relacionado','[[llama-primera]], [[teyo]]']],
body:`Excavado en la ladera, guarda la llama que [[meriwen]] encendió con la primera chispa. Si alguna vez se apaga, los [[custodios]] no saben si podrán volver a encenderla.

Tiene una columnata frente a la ladera, una escalinata y un brasero donde arde la [[llama-primera]]. En su archivo se guardan las [[tablillas]] desde la [[primera-vigilia]]. Aquí vive [[teyo]].`},

{id:'garfio',t:'Puerto Garfio',c:'lugares',col:'#c9a46a',reg:'dedos',x:60,z:1,map:'lugar-garfio',s:'El puerto principal de los Garfios, en la palma de la mano de Kor.',
info:[['Región','[[dedos]]'],['Fundado por','[[lisse]]'],['Habitantes','[[garfios]]']],
body:`El puerto principal de los [[garfios]], en la palma de la mano de Kor. Aquí vive [[nimae]] y aquí empieza su viaje.

Lo fundó [[lisse]] durante la [[separacion-pueblos]]. Sus casas son de piedra clara con techos de pizarra, y en la plaza del muelle se guarda la [[red-lisse]].`},

{id:'nudillo',t:'Aldea Nudillo',c:'lugares',col:'#c9a46a',reg:'dedos',x:72,z:-21,map:'lugar-nudillo',s:'Una aldea de pescadores sobre el nudillo de Kor, mirando al mar abierto.',
info:[['Región','[[dedos]]'],['Habitantes','[[garfios]]']],
body:`Una aldea de pescadores sobre el nudillo de Kor. Sus casas miran al mar abierto, de espaldas al volcán.

Sus pescadores son los únicos que salen más allá del [[mar]], donde dicen haber visto a las [[ballenas-cantoras]] más viejas.`},

{id:'faro',t:'El Faro de la Uña',c:'lugares',col:'#c9a46a',reg:'dedos',x:103,z:-10,map:'lugar-faro',s:'El faro que se enciende con agua de mar cuando Ondria está triste.',
info:[['Región','[[dedos]]'],['Relacionado','[[ondria]], [[guerra-redes]]']],
body:`Está en la punta del dedo más largo y no se enciende con fuego, sino con agua de mar que brilla cuando [[ondria]] está triste. Los [[garfios]] leen el futuro en su color.

Aquí se firmó el Pacto del Faro, que puso fin a la [[guerra-redes]]. Al comienzo del viaje de [[nimae]], el faro brilló de un color que nadie había visto.`},

{id:'torre',t:'La Torre Hundida',c:'lugares',col:'#8e8a58',reg:'bahia',x:-50,z:23,map:'lugar-torre',s:'La torre de hierro y basalto del rey Orvane, hundida junto con su ciudad.',
info:[['Región','[[bahia]]'],['Construida','58 a.H. – 0'],['Constructor','[[rey-orvane]]'],['Relacionado','[[hundimiento]], [[hoja-thaal]]']],
body:`El rey [[rey-orvane]] construyó una torre de hierro y basalto para llegar al corazón de Kor por debajo de la tierra. Cuando estaba por tocarlo, [[ondria]] subió la marea en una sola noche y hundió la ciudad entera. La punta de la torre todavía asoma sobre el agua.

Tiene una rampa en espiral y una corona de púas. Dentro, según [[caedran]], se guarda uno de los fragmentos de la [[hoja-thaal]], el que encuentra [[nimae]].`},

{id:'muelle',t:'El Muelle de los Ahogados',c:'lugares',col:'#8e8a58',reg:'bahia',x:-69,z:28.5,map:'lugar-muelle',s:'Un muelle abandonado donde en las noches sin luna se oyen campanas bajo el agua.',
info:[['Región','[[bahia]]'],['Existe desde','La [[era-sal]]']],
body:`En las noches sin luna se oyen campanas bajo el agua. Los [[orvanos]] creen que la ciudad sigue viva allá abajo, esperando a que alguien termine lo que empezó su rey.

Es el único muelle de la bahía. Desde aquí bajan los buzos orvanos, y aquí aparecen a veces los [[ahogados]].`},

{id:'puerta',t:'La Puerta de Sareth',c:'lugares',col:'#e9e4d6',reg:'salinas',x:-6,z:50,map:'lugar-puerta',s:'Dos columnas de sal: para pasar entre ellas hay que entregar un recuerdo.',
info:[['Región','[[salinas]]'],['Guardiana','[[voz-sareth]]']],
body:`Dos columnas de sal en medio del desierto. Para pasar entre ellas hay que entregar un recuerdo; [[sareth]] elige cuál, nunca el viajero.

La [[voz-sareth]] cobra el peaje. A [[nimae]] le quitó el rostro de su madre.`},

{id:'camino',t:'El Camino de los que Olvidan',c:'lugares',col:'#e9e4d6',reg:'salinas',x:7,z:56,map:'lugar-camino',s:'La senda de los Peregrinos de Sal, que cruzan la Puerta para olvidar una pena.',
info:[['Región','[[salinas]]'],['Recorrido por','[[peregrinos]]']],
body:`Los [[peregrinos]] cruzan la [[puerta]] para olvidar una pena. Vuelven en paz, aunque a veces ya no recuerdan su propio nombre.

El camino está marcado con montones de sal que los peregrinos levantan al pasar, uno por cada recuerdo que dejan.`},

{id:'espejo',t:'El Espejo Blanco',c:'lugares',col:'#e9e4d6',reg:'salinas',x:25,z:54,map:'lugar-espejo',s:'Un lago seco tan liso que refleja el cielo, donde se disuelven los muertos.',
info:[['Región','[[salinas]]'],['Relacionado','[[sareth]]']],
body:`Un lago seco tan liso que refleja el cielo. Los muertos que caminan hacia el sur llegan hasta aquí y se disuelven en su reflejo.

Ningún vivo pisa el Espejo. Las [[garzas-sal]] se posan en su orilla al atardecer.`},

{id:'islote',t:'El Islote del Llanto',c:'lugares',col:'#4fc1b5',reg:'mar',x:38,z:32,map:'lugar-islote',s:'Una roca solitaria en el mar interior, donde cayó la última lágrima de Ondria.',
info:[['Región','[[mar]]'],['Relacionado','[[era-llanto]], [[primer-latido]]']],
body:`Una roca solitaria en medio del mar interior. Dicen que es el lugar donde cayó la última lágrima de [[ondria]], justo antes del [[primer-latido]].

De la roca brota agua dulce que cae en cascadas al mar. Los [[garfios]] creen que beberla devuelve un recuerdo perdido.`},

{id:'arrecife-voces',t:'El Arrecife de las Voces',c:'lugares',col:'#4fc1b5',reg:'mar',x:-30,z:6,s:'Un arrecife donde el agua repite las voces de quienes se ahogaron.',
info:[['Región','[[mar]]'],['En el mapa','Todavía no']],
body:`Un arrecife de coral blanco entre el [[corazon]] y la [[bahia]]. Cuando el mar está calmo, el agua repite las voces de quienes se ahogaron cerca.

Como todas las [[lagrimas]], el mar recuerda. Los [[garfios]] no echan redes aquí por respeto.`},

/* ================= PUEBLOS ================= */
{id:'garfios',t:'Los Garfios',c:'pueblos',col:'#c9a46a',reg:'dedos',s:'Pescadores y navegantes de Los Dedos, devotos de Ondria.',
info:[['Dónde viven','[[dedos]]'],['Dios principal','[[ondria]]'],['Oficio','Pesca, navegación, sal'],['Fundadora','[[lisse]]'],['Qué temen','Que el mar deje de llorar']],
body:`Los Garfios son el pueblo más numeroso. Viven en [[garfio|Puerto Garfio]] y en las aldeas de [[dedos]], y casi todos viven del mar.

## Costumbres
Ponen una gota de agua de mar en los ojos de sus muertos para que [[ondria]] los reconozca. Antes de salir a pescar, tocan la [[red-lisse]]. Leen el futuro en el color del [[faro]].

## Historia
Descienden de [[lisse]], que tejió la primera red durante la [[separacion-pueblos]]. Pelearon contra los [[orvanos]] en la [[guerra-redes]].

## Hoy
Creen que hay que dejar descansar a [[kor]]. [[nimae]] es Garfio.`},

{id:'custodios',t:'Los Custodios de la Brasa',c:'pueblos',col:'#ff7a4d',reg:'corazon',s:'Guardianes del templo y de la llama primera, que cuentan los latidos de Kor.',
info:[['Dónde viven','[[corazon]]'],['Dios principal','[[meriwen]]'],['Oficio','Fragua, vigilia del volcán'],['Lugar sagrado','[[templo]]'],['Qué temen','Que el latido se detenga']],
body:`Los Custodios son los descendientes de los humanos que se quedaron junto a [[meriwen]] después de la [[separacion-pueblos]]. Son herreros y sacerdotes.

## La vigilia
Desde la [[primera-vigilia]], cuentan los latidos de [[kor]] cada amanecer y los anotan en las [[tablillas]] de basalto. Mantienen encendida la [[llama-primera]].

## Hoy
Notaron que el latido se volvió más lento en las últimas generaciones. El más viejo de ellos, [[teyo]], calcula que se detendrá en cuarenta años.`},

{id:'oyentes',t:'Los Oyentes',c:'pueblos',col:'#6fa06a',reg:'bosque',s:'Habitantes silenciosos del bosque, que aprenden escuchando a los árboles.',
info:[['Dónde viven','[[bosque]]'],['Dios principal','[[ilun]]'],['Oficio','Recolección, medicina, memoria oral'],['Fundadora','[[sefa]]'],['Qué temen','Que alguien queme el bosque']],
body:`Los Oyentes no escriben nada: todo lo que saben lo aprenden escuchando a los árboles de [[ilun]]. Viven en chozas bajas entre las raíces.

## El voto
Desde [[sefa]], hacen el [[voto-silencio]]: no hablan dentro del bosque. Se comunican con gestos y con un lenguaje de manos que solo ellos entienden.

## El secreto
Guardan un secreto sobre la [[hendidura]] que nadie les preguntó. [[ilse]] es su guardiana.`},

{id:'orvanos',t:'Los Orvanos',c:'pueblos',col:'#8e8a58',reg:'bahia',s:'Descendientes de la ciudad hundida, dispersos, que buscan terminar la obra de su rey.',
info:[['Dónde viven','Dispersos; antes en la [[bahia]]'],['Dios principal','[[thaal]], en secreto'],['Oficio','Comercio, exploración, saqueo de ruinas'],['Símbolo','[[anillo-abierto]]'],['Qué temen','Ser olvidados']],
body:`Los Orvanos descienden de los habitantes de la ciudad del rey [[rey-orvane]]. Después del [[hundimiento]], la sal les borró casi toda la memoria de su ciudad: solo recuerdan que fue grande.

## Costumbres
Llevan el [[anillo-abierto]] de hierro como recuerdo de la Torre. Desde la [[guerra-redes]] no pueden tener barcos propios, así que viajan como mercaderes en barcos ajenos y bucean en la bahía.

## Hoy
Quieren robar el fuego de [[kor]] antes de que se apague. Su último heredero es [[caedran]].`},

{id:'peregrinos',t:'Los Peregrinos de Sal',c:'pueblos',col:'#e9e4d6',reg:'salinas',s:'Personas de cualquier origen que cruzan la Puerta de Sareth para olvidar una pena.',
info:[['Origen','Cualquier pueblo'],['Diosa','[[sareth]]'],['Ruta','[[camino]]']],
body:`Los Peregrinos de Sal no forman un pueblo: son personas de cualquier origen que cruzan la [[puerta]] para olvidar una pena. Vuelven en paz, pero sin el recuerdo y, a veces, sin saber su propio nombre.

Se los reconoce por una cinta blanca en la muñeca. Los [[garfios]] los reciben con respeto; los [[oyentes]], con lástima.`},

/* ================= PERSONAJES ================= */
{id:'nimae',t:'Nimae de Garfio',c:'personajes',col:'#3cb7ad',av:'nimae',reg:'dedos',s:'Pescadora de 19 años que oye el latido de Kor desde el fondo del mar. Heroína del presente.',
info:[['Pueblo','[[garfios]]'],['Nacida en','293 d.H., [[garfio|Puerto Garfio]]'],['Papel','Heroína'],['Quiere','Saber por qué el corazón se apaga y si puede impedirlo']],
body:`Nimae es una pescadora de diecinueve años de [[garfio|Puerto Garfio]]. Desde chica bucea más hondo que nadie, y allá abajo oye algo que los demás no: el [[latido]] de [[kor]].

## Su madre
Su madre, Desna, desapareció en el mar cuando Nimae tenía doce años. Es lo que más recuerda, hasta que la [[voz-sareth]] le cobra justamente ese recuerdo.

## Su viaje
1. En [[garfio|Puerto Garfio]] oye el latido bajo el agua y el [[faro]] brilla de un color nuevo.
2. En el [[templo]], [[teyo]] le muestra las [[tablillas]].
3. En el [[arbol]], [[ilse]] la guía hasta el recuerdo de la Hendidura.
4. En la [[torre]] encuentra un fragmento de la [[hoja-thaal]] y conoce a [[caedran]].
5. En la [[puerta]] entrega el rostro de su madre.
6. En la [[hendidura]] debe elegir el destino de Kor.

!! Del otro lado de la Puerta, Nimae entiende que la segunda figura del recuerdo es [[meriwen]]. Su elección final queda abierta: devolver la hoja al mar para que Kor descanse, o clavarla en el corazón para despertarlo, sabiendo que eso apagaría a Meriwen.`},

{id:'teyo',t:'Teyo el Contador',c:'personajes',col:'#ff7a4d',av:'teyo',reg:'corazon',s:'El custodio más viejo, que lleva sesenta años anotando los latidos de Kor.',
info:[['Pueblo','[[custodios]]'],['Nacido en','234 d.H.'],['Papel','Mentor'],['Quiere','Que alguien crea sus tablillas antes de que sea tarde']],
body:`Teyo es el más viejo de los [[custodios]]. Empezó a contar los latidos a los dieciocho años y lleva sesenta haciéndolo cada amanecer en la [[cumbre]].

## Su cálculo
Comparando sus [[tablillas]] con las de [[aurek]], calculó que el latido se detendrá en unos cuarenta años. Nadie en el [[templo]] quiso creerle, hasta que llegó [[nimae]].

Su cuenta coincide, casi año por año, con la de los eslabones que quedan en las [[cadenas-espuma]]. Teyo no cree que sea casualidad.`},

{id:'ilse',t:'Ilse Sin Voz',c:'personajes',col:'#6fa06a',av:'ilse',reg:'bosque',s:'Guardiana del secreto de los Oyentes, que hizo voto de no hablar fuera del bosque.',
info:[['Pueblo','[[oyentes]]'],['Papel','Guardiana del secreto'],['Quiere','Que la verdad sobre la Hendidura salga sin romper su voto']],
body:`Ilse es la guardiana del [[arbol]]. A diferencia de los demás [[oyentes]], que solo callan dentro del bosque, ella hizo un voto más estricto: no hablar nunca fuera de él. Usa una hoja sobre la boca como señal.

## El dilema
Conoce el secreto de la [[hendidura]], pero no puede decirlo. Por eso guía a [[nimae]] hasta el árbol: si el árbol se lo muestra, Ilse no habrá roto su [[voto-silencio]].`},

{id:'caedran',t:'Caedran de Orvane',c:'personajes',col:'#8e8a58',av:'caedran',reg:'bahia',s:'Último heredero del rey Orvane, que quiere terminar la Torre y robar el fuego de Kor.',
info:[['Pueblo','[[orvanos]]'],['Edad','24 años'],['Papel','Rival'],['Lleva','El [[anillo-abierto]]'],['Quiere','Terminar la Torre y robar el fuego de Kor']],
body:`Caedran es el último descendiente directo de [[rey-orvane]]. Creció buceando en la [[bahia]] y conoce la [[torre]] por dentro mejor que nadie.

## Su ambición
Cree que su pueblo merece el fuego de [[kor]] y que el [[hundimiento]] fue una injusticia. Escucha las voces del viento sin saber que son de [[thaal]].

## Su error
Está convencido de que la segunda figura del recuerdo del [[arbol]] es su antepasado en una vida anterior. En la [[hendidura]] intenta romper la última de las [[cadenas-espuma]].`},

{id:'voz-sareth',t:'La Voz de Sareth',c:'personajes',col:'#cfe0e6',av:'voz',reg:'salinas',s:'Guardiana de la Puerta, que habla con la voz de quien uno perdió.',
info:[['Naturaleza','Servidora de [[sareth]]'],['Lugar','[[puerta]]'],['Papel','Guardiana'],['Quiere','Cobrar su recuerdo a cada viajero']],
body:`La Voz es una figura velada con una máscara de sal sin ojos. Nadie sabe si fue humana alguna vez.

Habla con la voz de la persona que el viajero perdió: a cada uno le habla alguien distinto. Así sabe qué recuerdo pesa más, y ese es el que cobra.`},

{id:'rey-orvane',t:'El rey Orvane',c:'personajes',col:'#8e8a58',reg:'bahia',hist:true,s:'Rey de la ciudad de la bahía, que construyó la Torre para robar el corazón de Kor.',
info:[['Pueblo','[[orvanos]]'],['Época','[[era-chispas]]'],['Llamado','El Insomne'],['Murió','Año 0, en el [[hundimiento]]']],
body:`Orvane gobernó la ciudad de la [[bahia]] durante sesenta y un años. Lo llamaban el Insomne porque decía que de noche oía a [[kor]] latir bajo su palacio.

## La Torre
En el año 58 a.H. empezó a construir la [[torre]] de hierro y basalto, que bajaba hacia el corazón del titán por dentro de la tierra. Murió en el [[hundimiento]], la noche en que estaba por tocarlo.

Los [[orvanos]] lo recuerdan como un visionario. Los demás pueblos, como un ladrón.`},

{id:'aurek',t:'Aurek el Primer Contador',c:'personajes',col:'#ff7a4d',reg:'corazon',hist:true,s:'El custodio que empezó a anotar los latidos de Kor en el año 12 d.H.',
info:[['Pueblo','[[custodios]]'],['Época','Comienzo de la [[era-sal]]'],['Conocido por','La [[primera-vigilia]]']],
body:`Después del [[hundimiento]], Aurek temió que la ira de [[ondria]] hubiera herido a [[kor]]. En el año 12 d.H. empezó a contar los latidos y a anotarlos en basalto: la [[primera-vigilia]].

Sus primeras [[tablillas]] registran doce latidos por día. Son la base del cálculo de [[teyo]].`},

{id:'lisse',t:'Lisse la Tejedora',c:'personajes',col:'#c9a46a',reg:'dedos',hist:true,s:'Fundadora de los Garfios, que tejió la primera red con la espuma de Ondria.',
info:[['Pueblo','[[garfios]]'],['Época','[[era-chispas]], hacia 450 a.H.'],['Legado','[[red-lisse]], [[garfio|Puerto Garfio]]']],
body:`Durante la [[separacion-pueblos]], Lisse bajó con su familia hasta la playa de [[dedos]]. Allí tejió la primera red con la espuma que [[ondria]] dejaba en la orilla, y esa noche pescaron por primera vez.

Fundó [[garfio|Puerto Garfio]]. La [[red-lisse]] todavía se guarda en la plaza del muelle.`},

{id:'sefa',t:'Sefa la Primera Oyente',c:'personajes',col:'#6fa06a',reg:'bosque',hist:true,s:'La mujer que oyó hablar a los árboles y fundó el voto de silencio de los Oyentes.',
info:[['Pueblo','[[oyentes]]'],['Época','[[era-chispas]], hacia 430 a.H.'],['Legado','[[voto-silencio]]']],
body:`Sefa fue la primera en oír lo que recordaban los árboles de [[ilun]]. Una noche gritó en el [[claro]] el nombre de una hija muerta, y el claro lo repitió durante cien años.

Después de eso juró no volver a hablar dentro del bosque, y su gente la siguió. Así nació el [[voto-silencio]].`},

/* ================= HISTORIA: ERAS ================= */
{id:'era-abrazo',t:'La Era del Abrazo',c:'historia',col:'#47423f',ord:1,era:'Sin tiempo',s:'La era sin tiempo en que Kor estaba entero y Ondria lo abrazaba.',
info:[['Duración','Sin tiempo'],['Comienza','Kor sube desde el abismo'],['Termina','[[golpe-thaal]]'],['Siguiente','[[era-llanto]]']],
body:`Kor está entero y [[ondria]] lo abraza. Todavía no hay islas, ni bosque, ni sal, ni humanos. Solo existen el mar, el titán y el cielo vacío donde vive [[thaal]].

Nadie sabe cuánto duró: no había nadie para contar. Del cuerpo entero de [[kor]] solo sobrevive tal como era el [[ojo]].`},

{id:'era-llanto',t:'La Era del Llanto',c:'historia',col:'#4fc1b5',ord:2,era:'100 años',s:'Los cien años en que Ondria lloró sobre el cadáver de Kor.',
info:[['Duración','100 años'],['Comienza','[[golpe-thaal]]'],['Termina','[[primer-latido]]'],['Anterior','[[era-abrazo]]'],['Siguiente','[[era-chispas]]']],
body:`[[thaal]] parte a [[kor]] con la Hendidura y el cuerpo se rompe en islas. [[ondria]] llora cien años sobre él.

De las lágrimas nacen el [[bosque]] y su dios [[ilun]], y la sal de las [[salinas]] con su diosa [[sareth]]. Ondria encadena a Thaal al cielo: el [[encadenamiento]].

La era termina cuando a Ondria se le agotan las lágrimas y el corazón de Kor vuelve a latir.`},

{id:'era-chispas',t:'La Era de las Chispas',c:'historia',col:'#ffb070',ord:3,era:'600 a.H. – 0',s:'Unos seiscientos años en que nacen los humanos, sus pueblos y la ciudad de Orvane.',
info:[['Duración','Unos 600 años'],['Comienza','[[primer-latido]]'],['Termina','[[hundimiento]]'],['Anterior','[[era-llanto]]'],['Siguiente','[[era-sal]]']],
body:`Nacen [[meriwen]] y los humanos. Al principio viven juntos alrededor del [[templo]]; después se dividen en cuatro pueblos durante la [[separacion-pueblos]].

Es la era de las fundaciones: [[garfio|Puerto Garfio]], el [[observatorio]] y la gran ciudad de la [[bahia]]. Termina cuando el rey [[rey-orvane]] levanta su [[torre]] para robar el corazón de Kor y [[ondria]] hunde la ciudad.`},

{id:'era-sal',t:'La Era de la Sal',c:'historia',col:'#e9e4d6',ord:4,era:'0 – 312 d.H. (presente)',s:'El presente: la ciudad de Orvane está bajo el agua y el latido de Kor se apaga.',
info:[['Duración','312 años hasta hoy'],['Comienza','[[hundimiento]]'],['Anterior','[[era-chispas]]'],['Año actual','312 d.H.']],
body:`La ciudad de Orvane está bajo el agua y el latido de [[kor]] se apaga: hoy late nueve veces por día. Los años se cuentan desde el [[hundimiento]] (ver [[calendario]]).

Es una era de declive lento. Los [[custodios]] cuentan los latidos desde la [[primera-vigilia]]; los [[garfios]] y los [[orvanos]] pelearon en la [[guerra-redes]]; en el [[ano-ceniza]] el volcán se estremeció. En 312 d.H. empieza el viaje de [[nimae]].`},

/* ================= HISTORIA: EVENTOS ================= */
{id:'golpe-thaal',t:'El Golpe de Thaal',c:'historia',col:'#9aa7ad',ord:1.5,era:'Fin de la Era del Abrazo',s:'El asesinato de Kor: Thaal lo parte de la cabeza al pecho mientras duerme.',
info:[['Cuándo','Fin de la [[era-abrazo]]'],['Responsable','[[thaal]]'],['Consecuencia','El cuerpo de Kor se rompe en islas'],['Lugar','[[hendidura]]']],
body:`Celoso del amor entre [[ondria]] y [[kor]], [[thaal]] afiló una tormenta hasta convertirla en una hoja y partió al titán de la cabeza al pecho mientras dormía.

Kor cayó de bruces sobre el mar y su cuerpo se rompió en las [[cat-regiones|regiones]] del archipiélago. La herida de la cabeza es la [[hendidura]]. La hoja se partió en tres: la [[hoja-thaal]].

El [[arbol]] recuerda el golpe, y en ese recuerdo hay una segunda figura.

!! La segunda figura es [[meriwen]]: avivó el fuego de Kor desde adentro y abrió la grieta por donde entró la hoja.`},

{id:'encadenamiento',t:'El Encadenamiento de Thaal',c:'historia',col:'#9aa7ad',ord:2.5,era:'Era del Llanto',s:'Ondria ata a Thaal al cielo con cadenas de espuma.',
info:[['Cuándo','[[era-llanto]]'],['Responsable','[[ondria]]'],['Consecuencia','[[cadenas-espuma]], [[estacion-thaal]]']],
body:`Sin dejar de llorar, [[ondria]] levantó espuma del mar y la trenzó en cadenas. Con ellas ató a [[thaal]] al cielo, por encima de la [[corona]].

Desde entonces el viento solo toca la tierra en invierno, cuando tira de las cadenas: la [[estacion-thaal]].`},

{id:'primer-latido',t:'El Primer Latido',c:'historia',col:'#ffb070',ord:2.9,era:'600 a.H.',s:'El corazón de Kor vuelve a latir y de sus chispas nacen Meriwen y los humanos.',
info:[['Cuándo','600 a.H., fin de la [[era-llanto]]'],['Lugar','[[cumbre]]'],['Consecuencia','Nacen [[meriwen]] y los humanos']],
body:`Cuando [[ondria]] agotó sus lágrimas, el corazón de [[kor]] volvió a latir. De su primera chispa nació [[meriwen]]. De las siguientes nacimos nosotros, dicen los humanos.

Las chispas volaron desde el cráter hasta las costas, y donde cayeron se encendieron los primeros fuegos de los pueblos. La primera llegó al lugar donde hoy está el [[templo]]: es la [[llama-primera]].`},

{id:'separacion-pueblos',t:'La Separación de los Pueblos',c:'historia',col:'#ffb070',ord:3.2,era:'Hacia 450 a.H.',s:'Los hijos de la chispa se dividen en cuatro pueblos, cada uno bajo un dios.',
info:[['Cuándo','Hacia 450 a.H.'],['Consecuencia','Nacen [[garfios]], [[custodios]], [[oyentes]] y [[orvanos]]']],
body:`Durante un siglo los humanos vivieron juntos alrededor del [[templo]]. Después de una larga hambruna se dividieron:

- Los que bajaron al mar con [[lisse]] fueron los [[garfios]].
- Los que se quedaron junto a la llama fueron los [[custodios]].
- Los que entraron al bosque detrás de [[sefa]] fueron los [[oyentes]].
- Los que siguieron las voces del viento hasta la bahía fueron los [[orvanos]].`},

{id:'hundimiento',t:'El Hundimiento',c:'historia',col:'#8e8a58',ord:3.9,era:'Año 0',s:'La noche en que Ondria sube la marea y hunde la ciudad de Orvane. También llamado la Marea del Olvido.',
info:[['Cuándo','Año 0 (comienzo del [[calendario]])'],['Responsable','[[ondria]]'],['Víctima','La ciudad de [[rey-orvane]]'],['Lugar','[[bahia]]']],
body:`El rey [[rey-orvane]] estaba por tocar el corazón de [[kor]] desde su [[torre]]. Esa noche un eclipse oscureció la bahía y [[ondria]] reclamó lo que todavía le pertenecía: subió la marea en una sola noche y el mar devoró la ciudad.

## La Marea del Olvido
Después del agua llegó la sal, que se extendió por el archipiélago y borró la memoria de los sobrevivientes. Por eso los [[orvanos]] casi no recuerdan su ciudad.

Bajo la montaña, el corazón resistió. Desde ese día se cuentan los años (ver [[calendario]]).`},

{id:'primera-vigilia',t:'La Primera Vigilia',c:'historia',col:'#ff7a4d',ord:4.1,era:'12 d.H.',s:'Aurek empieza a contar los latidos de Kor y a anotarlos en basalto.',
info:[['Cuándo','12 d.H.'],['Responsable','[[aurek]]'],['Consecuencia','Nacen las [[tablillas]]']],
body:`Temiendo que el [[hundimiento]] hubiera herido a [[kor]], [[aurek]] subió a la [[cumbre]] y contó los latidos de un día entero: doce. Lo anotó en una tablilla de basalto.

Desde entonces los [[custodios]] repiten la vigilia cada amanecer, sin haber fallado un solo día.`},

{id:'guerra-redes',t:'La Guerra de las Redes',c:'historia',col:'#c9a46a',ord:4.3,era:'141 – 147 d.H.',s:'Seis años de enfrentamientos entre Garfios y Orvanos por los barcos y la bahía.',
info:[['Cuándo','141 – 147 d.H.'],['Bandos','[[garfios]] contra [[orvanos]]'],['Termina','Pacto del Faro'],['Lugar','[[mar]], [[bahia]], [[faro]]']],
body:`Los [[orvanos]], sin barcos, empezaron a robarlos de las calas de [[dedos]] para bucear en la [[bahia]]. Los [[garfios]] respondieron quemando sus campamentos.

Durante seis años hubo emboscadas en el mar. La guerra terminó con el Pacto del Faro, firmado en el [[faro]]: los Orvanos pueden bucear en la bahía, pero ninguno puede tener un barco propio. Por eso hoy viajan como mercaderes en barcos ajenos.`},

{id:'ano-ceniza',t:'El Año de la Ceniza',c:'historia',col:'#ff7a4d',ord:4.5,era:'229 d.H.',s:'Kor se estremece, la ceniza cubre Los Dedos y el latido cae de once a diez.',
info:[['Cuándo','229 d.H.'],['Lugar','[[corazon]], [[dedos]]'],['Consecuencia','El latido baja de 11 a 10 por día']],
body:`Una mañana de la Brasa, el volcán se estremeció y lanzó una columna de ceniza que cubrió [[dedos]] durante toda una estación. Los barcos no pudieron salir y hubo hambre.

Cuando la ceniza bajó, los [[custodios]] contaron diez latidos. Desde la [[primera-vigilia]] solo habían visto caer uno.`},

/* ================= RELIQUIAS ================= */
{id:'hoja-thaal',t:'La Hoja de Thaal',c:'reliquias',col:'#9aa7ad',s:'La tormenta afilada con que Thaal mató a Kor, partida en tres fragmentos.',
info:[['Creador','[[thaal]]'],['Estado','Partida en tres fragmentos'],['Fragmentos','Fondo de la [[hendidura]]; la [[torre]]; desconocido']],
body:`Thaal afiló una tormenta hasta convertirla en una hoja. Al partir a [[kor]], la hoja se rompió en tres fragmentos fríos como el viento de invierno.

- El primero quedó en el fondo de la [[hendidura]].
- El segundo lo buscó el rey [[rey-orvane]] y quedó en la [[torre]]. Lo encuentra [[nimae]].
- Del tercero no se sabe nada. Se dice que lo tragó una de las [[ballenas-cantoras]].

Quien junte un fragmento con el corazón de Kor podría despertarlo o matarlo del todo.`},

{id:'tablillas',t:'Las Tablillas del Latido',c:'reliquias',col:'#ff7a4d',s:'Las tablillas de basalto donde los Custodios anotan los latidos de Kor desde el año 12 d.H.',
info:[['Desde','12 d.H.'],['Guardadas en','[[templo]]'],['Iniciadas por','[[aurek]]']],
body:`Son tablillas de basalto de los [[lagos]], una por día, grabadas con un punzón caliente. Hay más de cien mil en el archivo del [[templo]].

Registran el declive del [[latido]]: doce en 12 d.H., once hacia 150 d.H., diez desde el [[ano-ceniza]] y nueve hoy. Con ellas [[teyo]] calculó que a Kor le quedan unos cuarenta años.`},

{id:'llama-primera',t:'La Llama Primera',c:'reliquias',col:'#ffb070',s:'El fuego que Meriwen encendió con la primera chispa del corazón de Kor.',
info:[['Encendida','600 a.H., en el [[primer-latido]]'],['Guardada en','[[templo]]'],['Guardianes','[[custodios]]']],
body:`Arde en el brasero del [[templo]] desde el [[primer-latido]]. Todos los fuegos de los pueblos se encendieron alguna vez con una brasa de esta llama.

Los [[custodios]] creen que si se apaga no podrá volver a encenderse, porque solo una chispa del corazón de [[kor]] puede prenderla.`},

{id:'anillo-abierto',t:'El Anillo Abierto',c:'reliquias',col:'#8e8a58',s:'El anillo de hierro sin cerrar que llevan los Orvanos en recuerdo de la Torre.',
info:[['Pueblo','[[orvanos]]'],['Material','Hierro de la [[torre]]']],
body:`Los [[orvanos]] llevan un anillo de hierro que no cierra, en el dedo o colgado al cuello. Representa la obra que su rey dejó sin terminar.

El de [[caedran]] está hecho, según él, con un clavo de la propia [[torre]].`},

{id:'cadenas-espuma',t:'Las Cadenas de Espuma',c:'reliquias',col:'#cfe0e6',s:'Las cadenas con que Ondria ató a Thaal al cielo. Cada invierno se pierde un eslabón.',
info:[['Creadora','[[ondria]]'],['Ancladas en','[[corona]]'],['Eslabones','41 (en 312 d.H.)'],['Contadas en','[[observatorio]]']],
body:`Ondria trenzó espuma de mar hasta hacerla tan dura como la piedra y ató con ella a [[thaal]]: el [[encadenamiento]].

Cada [[estacion-thaal]], el viento tira y un eslabón se rompe. Según el [[observatorio]], quedan cuarenta y uno.

[[teyo]] notó que los eslabones y los latidos de [[kor]] se acaban casi al mismo tiempo.`},

{id:'red-lisse',t:'La Red de Lisse',c:'reliquias',col:'#c9a46a',s:'La primera red, tejida con espuma de Ondria, que los Garfios tocan antes de salir al mar.',
info:[['Tejida por','[[lisse]]'],['Guardada en','[[garfio|Puerto Garfio]]']],
body:`[[lisse]] la tejió con la espuma que [[ondria]] dejaba en la orilla. Nunca se rompió.

Cuelga en la plaza del muelle de [[garfio|Puerto Garfio]]. Los [[garfios]] la tocan antes de salir a pescar y ponen en ella un nudo cuando muere alguien en el mar.`},

/* ================= CRIATURAS ================= */
{id:'ballenas-cantoras',t:'Las ballenas cantoras',c:'criaturas',col:'#4fc1b5',reg:'mar',s:'Ballenas del mar interior que cantan los recuerdos del agua.',
info:[['Hábitat','[[mar]]'],['Relacionado','[[lagrimas]], [[hoja-thaal]]']],
body:`Grandes ballenas grises que viven en el [[mar]] y más allá. Su canto repite lo que el agua recuerda, y los [[garfios]] dicen que las más viejas cantan la [[era-abrazo]].

[[nimae]] las oye desde chica. Según una leyenda de [[nudillo]], una de ellas tragó el tercer fragmento de la [[hoja-thaal]].`},

{id:'garzas-sal',t:'Las garzas de sal',c:'criaturas',col:'#e9e4d6',reg:'salinas',s:'Aves blancas de las Salinas que se alimentan de los recuerdos olvidados.',
info:[['Hábitat','[[salinas]]']],
body:`Garzas de plumas blancas como la sal que caminan por las [[salinas]] picoteando el suelo. Los [[peregrinos]] dicen que comen los recuerdos que se dejan en el [[camino]].

Al atardecer se posan en la orilla del [[espejo]].`},

{id:'susurradores',t:'Los susurradores',c:'criaturas',col:'#6fa06a',reg:'bosque',s:'Insectos de luz del bosque, que los Oyentes llaman recuerdos.',
info:[['Hábitat','[[bosque]]']],
body:`Pequeños insectos que brillan con una luz verde clara y vuelan alrededor de los árboles de [[ilun]], sobre todo del [[arbol]]. Los [[oyentes]] los llaman recuerdos y creen que cada uno lleva algo que el árbol oyó.

Nunca salen del bosque.`},

{id:'lobos-ceniza',t:'Los lobos de ceniza',c:'criaturas',col:'#ff7a4d',reg:'corazon',s:'Lobos grises que duermen sobre la roca tibia del volcán y aúllan con cada latido.',
info:[['Hábitat','[[corazon]]']],
body:`Lobos de pelaje gris como la ceniza que viven en las laderas del [[corazon]]. Duermen sobre la roca tibia y beben en los [[lagos]].

Aúllan con cada [[latido]] de [[kor]]. Los [[custodios]] los consideran sagrados: dicen que el día que dejen de aullar, el corazón se habrá detenido.`},

{id:'ahogados',t:'Los ahogados',c:'criaturas',col:'#8e8a58',reg:'bahia',s:'Las figuras pálidas que se ven bajo el agua de la bahía.',
info:[['Hábitat','[[bahia]]'],['Relacionado','[[hundimiento]]']],
body:`Los buzos de la [[bahia]] cuentan que, entre las ruinas de la ciudad, se ven figuras pálidas que siguen caminando por las calles como si la ciudad no se hubiera hundido.

Nadie sabe si son los habitantes de la ciudad de [[rey-orvane]] o algo que la sal dejó en su lugar. Las campanas del [[muelle]] suenan cuando se acercan a la superficie.`},

/* ================= CONCEPTOS ================= */
{id:'latido',t:'El latido',c:'conceptos',col:'#ff7a4d',s:'El pulso del corazón de Kor, que marca el tiempo y se apaga lentamente.',
info:[['Hoy','9 latidos por día'],['En 12 d.H.','12 latidos por día'],['Registrado en','[[tablillas]]']],
body:`El corazón de [[kor]] late bajo la [[cumbre]]. Con cada latido la lava del cráter sube, los [[lagos]] se iluminan y los [[lobos-ceniza]] aúllan.

## Declive
| Año | Latidos por día |
|---|---|
| 12 d.H. | 12 |
| hacia 150 d.H. | 11 |
| 229 d.H. | 10 |
| hacia 300 d.H. | 9 |

## El latido como medida
Antiguamente el día se dividía en doce latidos. Como hoy late nueve veces, los [[custodios]] discuten si el día se acortó o si el latido se alarga. Ver [[calendario]].`},

{id:'estacion-thaal',t:'La Estación de Thaal',c:'conceptos',col:'#9aa7ad',s:'El invierno: la estación en que el viento tira de sus cadenas.',
info:[['Equivale a','Invierno'],['Relacionado','[[thaal]], [[cadenas-espuma]]']],
body:`Es la única estación en que [[thaal]] puede tocar la tierra. Tira de las [[cadenas-espuma]] y las tormentas golpean la [[corona]] y vuelven gris el [[mar]].

Al final de cada Estación de Thaal, el [[observatorio]] cuenta un eslabón menos.`},

{id:'calendario',t:'El calendario',c:'conceptos',col:'#e9e4d6',s:'Cómo se cuentan los años, las estaciones y el día en Vael\'mar.',
info:[['Año cero','El [[hundimiento]]'],['Año actual','312 d.H.']],
body:`## Años
Los años se cuentan desde el [[hundimiento]]: **a.H.** (antes del Hundimiento) y **d.H.** (después). La [[era-abrazo]] y la [[era-llanto]] no tienen años: nadie los contaba.

## Estaciones
- **La Calma**: primavera, cuando el mar está más quieto.
- **La Brasa**: verano, cuando el volcán humea más.
- **La Sal**: otoño, cuando el viento trae sal de las [[salinas]].
- **La Estación de Thaal**: invierno. Ver [[estacion-thaal]].

## El día
El día se dividía en doce latidos. Ver [[latido]].`},

{id:'voto-silencio',t:'El voto de silencio',c:'conceptos',col:'#6fa06a',s:'La promesa de los Oyentes de no hablar dentro del bosque.',
info:[['Pueblo','[[oyentes]]'],['Fundadora','[[sefa]]']],
body:`Los [[oyentes]] no hablan dentro del [[bosque]], porque los árboles de [[ilun]] guardan todo lo que oyen. Se comunican con un lenguaje de manos.

Lo fundó [[sefa]] después de gritar en el [[claro]]. Algunos, como [[ilse]], hacen un voto más estricto y no hablan nunca.`},

{id:'lagrimas',t:'Las lágrimas',c:'conceptos',col:'#4fc1b5',s:'El agua de Ondria, que guarda memoria: de ella nacieron el mar, el bosque y la sal.',
info:[['Origen','[[ondria]], durante la [[era-llanto]]']],
body:`Todo el agua de Vael'mar son lágrimas de [[ondria]], y el agua recuerda. Las que cayeron sobre piedra húmeda se volvieron bosque y guardan memoria; las que se secaron se volvieron sal y la borran.

Por eso el [[mar]] repite voces en el [[arrecife-voces]], las [[ballenas-cantoras]] cantan lo que oyeron y los [[garfios]] ponen agua de mar en los ojos de sus muertos.`}
]};
