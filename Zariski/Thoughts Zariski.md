# Toward Zariski geometry at arbitrary categorical height

These are provisional notes comparing Section 2 of *Higher Zariski Geometry*
with the Scholze--Stefanich formalism. We work throughout relative to an
arbitrary Stefanich ring $A$. The goal is first to construct a theory internal
to $A$ at each fixed categorical height and then to organize these theories
across all heights.

## 1. The basic observation: stability is not needed for smashing localizations

Fix the cutoff cardinal $\kappa:=\aleph_1$. Fix a Stefanich ring $A$. For
$n\geq 0$, set

$$
\mathcal V_n(A):=A_{n+1},
\qquad
\Ring_n(A):=\CAlg(A_{n+1}).
$$

Here $A_{n+1}$ is the ambient presentably symmetric monoidal higher category at height $n$. If $\mathbb P$ denotes the initial Stefanich ring, then $\mathbb P_{n+1}=n\Pr$, so the former absolute notation is recovered
as

$$
\Ring_n(\mathbb P)=\CAlg(n\Pr).
$$

The paper starts at height $1$ with

$$
\twoCAlg=\CAlg(\Catperf)
\simeq \CAlg(\Pr^L_{\mathrm{st},\omega}).
$$

The stable analogue inside the Scholze--Stefanich formalism is obtained by working over the Stefanich ring $\St(\mathbb S)$. Its first categorical level is

$$
\St(\mathbb S)_1=\D(\mathbb S),
$$
and $\St(\mathbb S)_2=1\Pr_{\D(\mathbb S)}$. More generally, a map $\St(\mathbb S)\to A$ makes $A_1$ stable. None of the definitions of an idempotent algebra, its module category, or extension of scalars requires this stability, so it is natural to formulate the theory for arbitrary $A$ and add stability hypotheses only when they are needed.

There is, however, an important distinction which stability obscures:

- idempotent **algebras** produce smashing localizations and correspond, on the Gestalt side, to Scholze's proper/closed injections;
- idempotent **coalgebras** produce smashing colocalizations and correspond, on the Gestalt side, to Scholze's etale/open injections.

When the relevant ambient symmetric monoidal category is stable, a cofiber
sequence

$$
C\longrightarrow \mathbb 1\longrightarrow E
$$
can relate an idempotent coalgebra $C$ to a complementary idempotent algebra $E$. Without stability this passage is not reversible, as emphasized by the warning after the construction of complements in the Gestalten notes. Consequently, over an arbitrary Stefanich base $A$ there are potentially two different Zariski-type geometries: an algebraic/smashing one and a
coalgebraic/open one.

## 2. Analogue of Section 2.A: higher rings and free constructions

The first formal claims to establish are the following.

### Expected presentability package

For every $n\geq0$:

1. $\mathcal V_n(A)=A_{n+1}$ is a $\kappa$-presentably symmetric monoidal category whose tensor product preserves $\kappa$-compact objects in each variable.
2. $\Ring_n(A)=\CAlg(A_{n+1})$ is $\kappa$-presentable.
3. Its $\kappa$-compact objects form an essentially small category closed under finite colimits.
4. The free commutative algebra monad preserves $\kappa$-compact objects.

The last point should follow from the fact that the $E_\infty$-operad is countable, exactly as in the appendix on compact algebras and modules in the Gestalten notes. This is the $\aleph_1$-analogue of the compact-generation argument for $\twoCAlg$ in Section 2.A of the paper.

There should also be a free internal higher ring on one object of $A_{n+1}$. However, if smashing localizations are taken as primitive, we may not need an explicit model immediately. Its eventual role would be to give a single universal compact smashing localization internal to $A$, analogous in
the absolute stable case to 

$$
\Sp^\omega\{x\}\longrightarrow\Sp^\omega,
\qquad x\longmapsto0.
$$

### Transition between heights

The adjunction 

$$
\Perf_{(-)}:\CAlg(\Sp)
\rightleftarrows \twoCAlg:\End(\mathbb 1)
$$
from the paper is the first stable instance of the internal transition adjunctions

$$
\Mod^A_{n+1}:\Ring_n(A)=\CAlg(A_{n+1})
\rightleftarrows
\CAlg(A_{n+2})=\Ring_{n+1}(A):\End^A_{n+1}.
$$

The left adjoints are fully faithful. A central goal should therefore be to prove that they induce morphisms between the relative Zariski geometries at successive heights. For $A=\St(\mathbb S)$, the comparison between classical/Dirac Zariski geometry and the geometry of 2-rings would then be the first member of an entire tower of comparison transformations.

## 3. Analogue of Section 2.B: Bousfield versus smashing localizations

### Internal Bousfield localizations

Let $R,S\in\Ring_n(A)$. An **internal Bousfield localization** is a
symmetric monoidal morphism

$$
q:R\longrightarrow S
$$

whose underlying morphism in $A_{n+1}$ admits a fully faithful right adjoint
internal to $A_{n+1}$. Equivalently, $S$ is a reflective localization of $R$
in the ambient higher-categorical sense. We call it $\kappa$-compact when it
is a $\kappa$-compact object of the slice $(\Ring_n(A))_{R/}$ and its source
and target lie in $\Ring_n(A)^\kappa$.

This is the direct translation of the paper's Karoubi quotients. For a small
stable 2-ring $K$ and a thick tensor ideal $I$, passage to
$\Ind_\kappa$-objects sends

$$
K\longrightarrow K/I
$$

to a symmetric monoidal Bousfield localization

$$
\Ind_\kappa(K)\longrightarrow\Ind_\kappa(K/I).
$$

Its kernel is $\Ind_\kappa(I)$. It need not be smashing: the fully faithful
right adjoint need not satisfy the projection formula, so the target need not
be modules over an idempotent algebra of the source. Rigidity in
`Zariski.tex` is precisely what makes these finite Bousfield localizations
smashing.

Outside a pointed or stable setting, a Bousfield localization is better
recorded by the class $W_q$ of morphisms of $R$ which it inverts, rather than
by a kernel of objects.

If these are chosen as the admissible maps, their geometry axioms require a
parallel localization lemma: internal Bousfield localizations should be stable
under tensor base change, composition, left cancellation, and retracts. In an
ordinary presentable category these statements are expressed using reflective
subcategories or idempotent monads. The same arguments should internalize to
$A_{n+1}$, but unlike the smashing case they cannot be reduced immediately to
the poset $\Idem(R)$ and should be checked separately.

### Smashing localizations

Let $R\in\Ring_n(A)=\CAlg(A_{n+1})$. Write

$$
\Idem(R)\subseteq\CAlg(R)
$$

for the poset of idempotent commutative algebras. Thus an object is a
commutative algebra $E$ equipped with $\mathbb 1_R\to E$ such that

$$
E\otimes_R E\simeq E.
$$

It determines a symmetric monoidal smashing localization

$$
L_E:R\longrightarrow R_E:=\Mod_E(R),
\qquad X\longmapsto E\otimes_R X.
$$

The forgetful functor $R_E\to R$ is fully faithful, with essential image the
$E$-local objects. This construction takes place internally in $A_{n+1}$; no
stability is used.

The analogue of the quotient--ideal adjunction in the paper should be the
fully faithful functor

$$
\Idem(R)\longrightarrow (\Ring_n(A))_{R/},
\qquad E\longmapsto (R\to R_E),
$$

whose essential image consists of the smashing localizations of $R$.
This statement is essentially formal from the module--endomorphism
adjunction.

### Base change

Given $R\to S$ in $\Ring_n(A)$, put

$$
E_S:=S\otimes_R E.
$$

Then $E_S$ is idempotent and one expects a cocartesian square

$$
\begin{CD}
R @>>> R_E\\
@VVV @VVV\\
S @>>> S_{E_S}.
\end{CD}
$$

This is the direct analogue of base change for Karoubi quotients. Composition
and left cancellation of smashing localizations can be expressed entirely in
terms of the order on $\Idem(R)$. Retract-closure should also be formal, but
needs to be checked in the arrow category of $\Ring_n(A)$.

### Compact and principal smashing localizations

To obtain a small Lurie geometry, we need a finiteness condition. There is a
canonical module--endomorphism adjunction

$$
\Mod_{(-)}(R):\CAlg(R)
\rightleftarrows
\CAlg(\Mod_R(A_{n+1}))
\simeq (\Ring_n(A))_{R/}
:\End_{(-)}(\mathbb 1).
$$

The left adjoint is fully faithful and the right adjoint preserves
$\kappa$-filtered colimits. Since the left adjoint preserves all colimits, it
follows formally that

$$
E\in\CAlg(R)^\kappa
\quad\Longleftrightarrow\quad
\bigl(R\longrightarrow R_E=\Mod_E(R)\bigr)
\in\bigl((\Ring_n(A))_{R/}\bigr)^\kappa.
$$

This equivalence does not use stability and does not require $E$ to be
idempotent. We therefore make the following definition:

> An idempotent $E\in\Idem(R)$ is **$\kappa$-compact** if it is
> $\kappa$-compact as an object of $\CAlg(R)$, or equivalently if
> $R\to R_E$ is $\kappa$-compact in $(\Ring_n(A))_{R/}$.

Here it is essential that $E$ be compact as an $R$-algebra, not as an
underlying object of $R$. For example, in $R=\D(B)$ the idempotent algebra
$E=B[1/f]$ is compact as a $B$-algebra, since it has the finite presentation
$B[t]/(ft-1)$, although its underlying $B$-module is generally not compact.
The corresponding localization has kernel generated by the compact object
$B/f$.

If filtered colimits in $\Idem(R)$ are computed in $\CAlg(R)$, then a
$\kappa$-compact $R$-algebra is also compact as an element of the poset
$\Idem(R)$. The converse is not formal: compactness in the poset only tests
filtered diagrams of idempotents, whereas compactness in $\CAlg(R)$ tests all
$R$-algebras.

The word **principal** should be reserved for a stronger, genuinely
single-generator condition. One possible definition internal to $A$ is that
$E$ is $\kappa$-principal if there is a $\kappa$-compact morphism

$$
u:x\longrightarrow y
$$

in $R$ such that $R_E$ is the universal symmetric monoidal smashing
localization of $R$ in which $u$ becomes invertible. In a stable category this
is equivalent to killing the single object $\operatorname{cofib}(u)$; thus the
condition can be written

$$
\ker(E\otimes_R-)=\operatorname{Loc}^{\otimes}(z)
$$

for one $\kappa$-compact object $z$. This recovers the paper's use of
"principal": a compact thick tensor ideal is generated by one object. More
generally, a family of fewer than $\kappa$ generators can be combined into one
by a $\kappa$-small coproduct when the relevant category is sufficiently
pointed or semiadditive. Without such a hypothesis, inverting one coproduct of
morphisms need not be equivalent to inverting the individual morphisms.

Thus every $\kappa$-principal idempotent should be $\kappa$-compact, while the
converse would be a substantive coherence or telescope-type theorem. For the
relative theory over $A$, $\kappa$-compactness is the appropriate primitive
finiteness condition.

## 4. Nil-conservative and descent covers

### The cover condition of `Zariski.tex`

The paper does not define its covers by descent. A finite family of Karoubi
quotients $q_i:K\to K_i$ is a cover when

$$
\bigcap_i\ker(q_i)\subseteq\sqrt{0};
$$

in other words, every object killed by all the $q_i$ is tensor-nilpotent.
This condition is support-theoretic: the Balmer spectrum only sees radical
thick tensor ideals, and tensor-nilpotent objects belong to every prime. Thus
the displayed condition says exactly that the corresponding basic opens cover
the prime spectrum. It is not, by definition, a descent condition.

There is a base-independent formulation using morphisms rather than kernels.
For morphisms $u:x\to y$ and $v:x'\to y'$ in $R$, form their pushout product

$$
u\mathbin{\square}v:
(y\otimes x')\amalg_{x\otimes x'}(x\otimes y')
\longrightarrow y\otimes y'.
$$

Call $u$ **tensor-nilpotent** if some iterated pushout product
$u^{\mathbin{\square}m}$ is an equivalence. For a finite family of internal
Bousfield localizations $q_i:R\to R_i$, with $W_{q_i}$ the class of morphisms
inverted by $q_i$, define the family to be **nil-conservative** if

$$
\bigcap_i W_{q_i}
\subseteq
\sqrt{\operatorname{Eq}(R)}
:=\{u\mid u^{\mathbin{\square}m}\text{ is an equivalence for some }m\}.
$$

When $R$ is stable,

$$
\operatorname{cofib}(u^{\mathbin{\square}m})
\simeq\operatorname{cofib}(u)^{\otimes m},
$$

so this recovers the paper's common-kernel condition. If every object of $R$
is dualizable, tensor-nilpotent objects vanish; nil-conservativity then reduces
to ordinary joint conservativity.

This gives a candidate **Bousfield/nilpotent geometry** on arbitrary
$\Ring_n(A)$. It is the closest analogue of the geometry actually defined in
`Zariski.tex`, although identifying its spectrum with a prime spectrum would
require a suitable theory of radical tensor congruences at height $n$.

### Descent covers

Let

$$
R\longrightarrow R_{E_i},\qquad i\in I,
$$

be a finite family of $\kappa$-compact smashing localizations in
$\Ring_n(A)$, and set

$$
S:=\prod_{i\in I}R_{E_i}.
$$

**Definition.** The family $\{R\to R_{E_i}\}_{i\in I}$ is a **cover** if
$R\to S$ is an effective descent morphism. Equivalently, the augmented
Čech--Amitsur comparison

$$
R\longrightarrow
\operatorname*{Tot}_{[p]\in\Delta}
\bigl(S^{\otimes_R(p+1)}\bigr)
$$

is an equivalence in $\Ring_n(A)$.

This is a second, descent-oriented definition available over an arbitrary
Stefanich base. It directly encodes gluing, whereas nil-conservativity is the
support-theoretic condition closer to the paper.

Descent should imply that the localization functors

$$
L_{E_i}:R\longrightarrow R_{E_i}
$$

are jointly conservative. The important comparison problem is the converse.
Stability of $A_1$ alone is not sufficient, already at height $1$. The
non-rigid warning in `Zariski.tex` gives the stable 2-ring

$$
K=\Fun([1],\Sp)^\omega.
$$

Its source and target Karoubi quotients are jointly conservative, but descent
would identify $K$ with $\Sp^\omega\times\Sp^\omega$, which is false. Thus the
correct question is:

> **Stable-base descent question.** Suppose that $A_1$ is stable and that
> $R\in\Ring_n(A)$ satisfies an appropriate internal rigidity,
> dualizability, or descendability hypothesis. Is a finite family of
> $\kappa$-compact smashing localizations a descent cover if and only if the
> $L_{E_i}$ are jointly conservative, for every categorical height $n$?

At height $1$, rigidity should recover the stable Mayer--Vietoris argument in
`Zariski.tex`. The additional problem at higher height is that $A_{n+1}$
itself is not an ordinary stable category merely because $A_1$ is stable.
There are two possible approaches to propagating the argument upward:

1. **Internal Barr--Beck.** The product localization $R\to S$ has a right
   adjoint. Joint conservativity supplies the conservative hypothesis; one
   must show that the functor preserves the relevant split totalizations in
   the higher category $A_{n+1}$.
2. **Higher Mayer--Vietoris.** For two idempotents $E$ and $F$, prove that
   joint conservativity makes the square

   $$
   \begin{CD}
   R @>>> R_E\\
   @VVV @VVV\\
   R_F @>>> R_{E\otimes_R F}
   \end{CD}
   $$

   cartesian in $\Ring_n(A)$, and then deduce finite Čech descent. One might
   try to prove this by applying internal mapping objects and inducting down
   the Stefanich tower until reaching the stable category $A_1$.

Thus stability of $A_1$ supplies the bottom-level Mayer--Vietoris argument,
but a rigidity-type hypothesis is needed to rule out the known non-rigid
failure of gluing. The precise higher-categorical hypothesis and inductive
mechanism remain to be established.

### The available choices

The admissible maps and the covering condition are independent choices:

| Admissible maps | Covering families | Character |
| --- | --- | --- |
| compact internal Bousfield localizations | nil-conservative families | closest analogue of `Zariski.tex` |
| compact internal Bousfield localizations | effective-descent families | largest localization-based descent geometry |
| compact smashing localizations | nil-conservative families | radical geometry of the smashing-localization lattice |
| compact smashing localizations | effective-descent families | intrinsic smashing/descent geometry |
| compact smashing colocalizations | effective-epimorphic or descent families | coalgebraic/open Gestalt geometry |

Thus, if the goal is to extend the paper as literally as possible, internal
Bousfield localizations should be the primary admissible maps. If the goal is
instead a stability-free geometry controlled by idempotent algebras and
Scholze's proper injections, the smaller smashing class is more natural. Both
are legitimate candidates and agree only under an additional projection
formula, such as the one supplied by rigidity in the paper.

## 5. The smashing/descent candidate geometry

Define

$$
\mathcal G_n^{\mathrm{sm}}(A)
:=(\Ring_n(A)^\kappa)^{\mathrm{op}}.
$$

The proposed admissibility structure is:

- admissible morphisms are opposite to compact smashing localizations
  $R\to R_E$ between $\kappa$-compact internal $A$-rings;
- admissible covers are finite descent covers by such localizations.

To prove that this is a geometry in Lurie's sense, it remains to verify:

1. $\Ring_n(A)^\kappa$ has finite colimits;
2. compact smashing localizations are stable under base change;
3. they are stable under left cancellation and retracts;
4. the proposed covering families generate a Grothendieck topology.

The first item is immediate from $\kappa$-presentability. The remaining items
can be analyzed as follows.

### (2) Base change

For $R\to S$ in $\Ring_n(A)$, base change sends $E$ to
$E_S=S\otimes_R E$, and

$$
E_S\otimes_S E_S
\simeq
S\otimes_R(E\otimes_R E)
\simeq E_S.
$$

Moreover,

$$
S\otimes_RR_E\simeq S_{E_S},
$$

so the pushout of a smashing localization is smashing. On slice categories,
base change is left adjoint to restriction along $R\to S$, and restriction
preserves $\kappa$-filtered colimits. Hence base change preserves
$\kappa$-compact objects in the slice. If all vertices lie in
$\Ring_n(A)^\kappa$, the new target is also $\kappa$-compact because it is a
finite colimit of $\kappa$-compact objects. Thus compact smashing
localizations are stable under base change.

### (3) Composition, cancellation, and retracts

Smashing localizations under a fixed $R$ form the poset $\Idem(R)$. If
$E\leq F$, the induced map

$$
R_E\longrightarrow R_F
$$

is the smashing localization of $R_E$ at $F$, regarded as an
$E$-local idempotent. It follows that smashing localizations are closed under
composition. It also gives left cancellation: if $R\to R_E$ and
$R\to R_F$ are smashing and the second factors through the first, then the
factor $R_E\to R_F$ is smashing. Compactness is preserved because the source
and target remain in $\Ring_n(A)^\kappa$.

Retract-closure should be isolated as a lemma. For a fixed source $R$, the
fully faithful functor

$$
\Idem(R)\hookrightarrow(\Ring_n(A))_{R/}
$$

has retract-closed essential image: $\Idem(R)$ is idempotent complete, and
the module--endomorphism embedding is fully faithful. More intrinsically, the
idempotence condition on a localization is an equivalence of the form
$R_E\otimes_RR_E\simeq R_E$, which is preserved under retracts. Applying
this observation to a retract diagram in the arrow category should prove the
varying-source statement. Compactness is automatically retract-closed.

Thus (2) and the composition/cancellation parts of (3) are formal from the
idempotent package; the global retract statement still deserves a written
lemma.

### (4) The topology

There are again two different assertions. Given any collection of finite
descent families, there is formally a smallest Grothendieck topology
containing their generated sieves. This suffices for the bare requirement
that the topology be generated by admissible maps.

It is not formal that the effective-descent families themselves form a
Grothendieck pretopology, or that every cover in the generated topology is
again an effective-descent family. For this stronger statement one must prove:

1. identity families satisfy descent;
2. effective descent is stable under base change in $\Ring_n(A)$;
3. effective descent is transitive under refinements;
4. these operations preserve the compactness conditions.

Comonadic functors are not automatically closed under arbitrary base change
or composition. One can either define the topology to be generated by the
chosen descent families and make no stronger claim, or work with
**universally effective descent** and prove the required internal Barr--Beck
and transitivity statements. Thus the topology condition contains genuine
work if descent is meant to characterize the covers rather than merely
generate them.

The spectrum supplied by this geometry should be controlled by the locale of
compact smashing localizations internal to $A$. For $A=\St(\mathbb S)$ and
at height $1$, this locale should agree on rigid objects with the Hochster
dual of the lattice of radical thick tensor ideals, recovering the Balmer
spectrum. At higher heights it is an intrinsic replacement for the Balmer
spectrum, rather than the Balmer spectrum of an underlying $1$-category.

## 6. The coalgebraic/open variant

Let $\coIdem(R)$ denote the poset of idempotent cocommutative coalgebras
$C\to\mathbb 1_R$. Such a coalgebra determines a smashing colocalization

$$
\coMod_C(R)\hookrightarrow R
$$

whose right adjoint is the cofree functor $-\otimes C$. Since tensoring
preserves colimits, the cofree functor can itself be regarded as a morphism in
the presentable formalism.

For the fixed Stefanich ring $A$, an idempotent algebra in $A_{m+1}$
classifies an $m$-proper injection over the Gestalt associated to $A$, whereas
an idempotent coalgebra in $A_{m+1}$ classifies an $m$-étale injection. The
same statement applies after replacing $A$ by the internal Stefanich
$A$-algebra represented by an object $R\in\Ring_n(A)$. Thus:

- $\mathcal G_n^{\mathrm{sm}}(A)$ is naturally related to Scholze's closed
  immersions;
- a coalgebraic geometry is naturally related to Scholze's open immersions.

The coalgebraic version has a particularly natural notion of cover on the
Gestalt side: a family of open injections covers if its coproduct is an
effective epimorphism, or equivalently if its Čech nerve realizes to the
target. The theorem that $n$-étale objects form a countably toposic category
suggests that this open-cover theory should work over the arbitrary fixed base
$A$ and without stability.

### Interpretation for 2-rings

Let $K$ be a small stable 2-ring. The presentable category $\Ind_\kappa(K)$
is stable, independently of whether $K$ is rigid. Therefore every smashing
idempotent algebra $E$ has a complementary idempotent coalgebra

$$
C:=\operatorname{fib}(\mathbb 1\longrightarrow E),
$$

and conversely

$$
E\simeq\operatorname{cofib}(C\longrightarrow\mathbb 1).
$$

The two associated categories encode complementary pieces:

$$
\Mod_E(\Ind_\kappa K)
\quad\text{is the localized quotient, while}\quad
\coMod_C(\Ind_\kappa K)
\quad\text{is its acyclic kernel.}
$$

For a principal Karoubi quotient $K\to K/\langle x\rangle$ which is
smashing, this becomes

$$
\Mod_E(\Ind_\kappa K)\simeq\Ind_\kappa(K/\langle x\rangle),
\qquad
\coMod_C(\Ind_\kappa K)\simeq\Ind_\kappa\langle x\rangle.
$$

Thus the algebraic datum records the basic open quotient of the Balmer
spectrum, while the coalgebraic datum records its closed support-theoretic
complement. Complementation reverses the order. Transporting a geometry
across this anti-equivalence merely reformulates the same data; independently
declaring the coalgebraic pieces to be opens instead leads naturally toward a
Hochster-dual or support-side topology.

This comparison does not identify the coalgebraic geometry with the full
geometry of `Zariski.tex` for a non-rigid 2-ring. A general Karoubi quotient is
only a Bousfield localization after passage to $\Ind_\kappa$ and need not be
smashing. In that case there is no idempotent algebra $E$, hence no
complementary coalgebra $C$, encoding the quotient. For rigid 2-rings the
projection formula makes all the finite Karoubi localizations in the paper
smashing, and both descriptions are available.

The appropriate finiteness condition on the coalgebra side should not be
compactness of $C$ as an underlying object: an acyclization coalgebra can be
noncompact even for a finite localization. The correct condition is instead
that its comodule category, or equivalently its kernel, be generated by a
$\kappa$-compact object.

If $A_1$ is stable, for example because $\St(\mathbb S)\to A$, the same
cofiber/fiber construction relates algebra and coalgebra idempotents at the
first categorical level. This recovers the connection with traditional
tensor-triangular Zariski geometry.

It does **not** make the underlying categories at every higher level stable.
Indeed, the warning in the Gestalten notes explicitly points out that this
stability can only occur at the lowest relevant categorical level. Thus at
height $n>1$, even when $A_1$ is stable, the algebraic and
coalgebraic geometries remain genuinely distinct unless some new
higher-categorical complementation principle is found.

## 7. What becomes of rigidity?

Neither internal Bousfield nor smashing localizations require rigidity in
their definitions. If smashing localizations are chosen as primitive, one has
simply restricted the admissible class from the outset. If internal Bousfield
localizations are chosen, rigidity becomes the condition which compares them
with the smashing subclass. Thus the rigidity subsection should be treated as
a comparison and descent subsection rather than as part of the basic
definition.

Rigidity or a higher analogue may still be needed for:

- identifying compact objects with dualizable objects;
- proving that compact Bousfield localizations are smashing;
- identifying nil-conservative covers with jointly conservative covers;
- proving that joint conservativity implies descent when $A_1$ is stable;
- showing that localization preserves the chosen compact/dualizable core;
- comparing the smashing spectrum with a prime-ideal spectrum;
- proving full faithfulness of the relative spectrum over $A$.

One must not simply replace $\omega$-compact by $\aleph_1$-compact here:
countable colimits of dualizable objects need not be dualizable. A plausible
higher hypothesis should instead be phrased using atomic or dualizable
generation.

## 8. Recovery of Section 2 of `Zariski.tex`

Take $A=\St(\mathbb S)$ and height $n=1$, and restrict to compactly generated
stable categories. The different translations then specialize as follows:

| `Zariski.tex` | General internal translation | Under rigidity |
| --- | --- | --- |
| thick tensor ideal $\mathcal I\subseteq K$ | Bousfield kernel $\Ind_\kappa(\mathcal I)$ | kernel of a finite smashing idempotent |
| Karoubi quotient $K\to K/\mathcal I$ | internal Bousfield localization | smashing localization by an idempotent algebra |
| principal ideal | $\kappa$-compact Bousfield localization | $\kappa$-compact smashing localization generated by one object |
| $\bigcap_i\ker(f_i)\subseteq\sqrt 0$ | nil-conservative family | jointly conservative family |
| Zariski descent | an additional property, not part of the cover definition | follows from the rigid Mayer--Vietoris argument |
| complementary kernel | available for smashing localizations | idempotent coalgebra encoding the thick ideal |

Thus internal Bousfield localizations give the literal extension of Section 2.
The smashing geometry is a smaller, more algebraic variant which agrees with
it on the rigid locus and continues to make sense without stability. The
coalgebraic version records the complementary kernel whenever the Bousfield
localization is smashing.

## 9. Compatibility across heights and passage to $A$-algebras

The construction is now relative to the fixed Stefanich ring $A$ from the
outset. The presentations

$$
\StRing_{A/}\simeq\StRing(A)
\simeq\operatorname*{colim}_{m}\CAlg(A_m)
$$

then provide the bridge to all heights simultaneously.

At height $n$, an object $R\in\Ring_n(A)$ determines, via the fully faithful
inclusion

$$
\Ring_n(A)=\CAlg(A_{n+1})\hookrightarrow\StRing_{A/},
$$

an $n$-affine Stefanich $A$-algebra. A compact idempotent $E\in\Idem(R)$
then gives a localization $R\to R_E$ in $\Ring_n(A)$ and hence a map between
the corresponding $n$-affine Stefanich $A$-algebras. The classification of
injections in the Gestalten notes identifies its geometric meaning.

A levelwise localization of a Stefanich ring will generally produce only a
preStefanich ring. It must be spectrified before it defines an object of
$\StRing_{A/}$. Consequently, the all-height theory should be constructed in
three stages:

$$
\text{fixed-height relative geometries }\mathcal G_n^{\mathrm{sm}}(A)
\longrightarrow
\text{compatibility under }\Mod^A\dashv\End^A
\longrightarrow
\text{spectrified geometry on }\StRing_{A/}.
$$

The basic stable base is the Stefanich ring

$$
\St(\mathbb S)
=(\Omega^\infty\mathbb S,\D(\mathbb S),1\Pr_{\mathbb S},
2\Pr_{\mathbb S},\ldots),
$$

A relative base with stable first level is supplied by a map
$\St(\mathbb S)\to A$, that is, by an object
$A\in\StRing_{\St(\mathbb S)/}$. Notation such as
$\StRing_{\D(\mathbb S)/}$ should be understood as shorthand via the
corresponding shifted slice.

## 10. Immediate questions

1. For $R\in\Ring_n(A)$, when does compactness of an idempotent in the poset
   $\Idem(R)$ imply compactness as an object of $\CAlg(R)$?
2. Under which hypotheses is every $\kappa$-compact idempotent generated by a
   single $\kappa$-compact morphism, and hence $\kappa$-principal?
3. Should the primary admissible class consist of compact internal Bousfield
   localizations, with smashing localizations as a distinguished subclass?
4. Does the pushout-product radical of inverted morphisms define a coherent
   locale whose spectrum generalizes the Balmer spectrum?
5. Do universally effective-descent families form a Grothendieck pretopology
   on the compact Bousfield or smashing localizations?
6. If $A_1$ is stable, which additional internal rigidity or dualizability
   hypothesis makes effective descent for finite families of compact smashing
   localizations in $\Ring_n(A)$ equivalent to joint conservativity, for every
   $n$?
7. Should the primary relative theory use algebra idempotents,
   coalgebra idempotents, or retain both as a closed/open pair of geometries?
8. Do the transition functors $\Mod^A_{n+1}$ preserve the chosen admissible
   localizations and covering families, thereby defining morphisms
   $\mathcal G_n^{\mathrm{sm}}(A)\to
   \mathcal G_{n+1}^{\mathrm{sm}}(A)$?
9. Does the resulting tower of relative spectra stabilize for objects coming
   from $\StRing_{A/}$?
