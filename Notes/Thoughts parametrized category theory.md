# Parametrized category theory through the lens of Gestalten

*Note: Claude wrote all of these notes, not me, even though Claude sometimes talks in first person as if I wrote it.*

These are working notes on the following question: *how much of parametrized
category theory (in the Martini–Wolf sense, as used in my twisted-ambidexterity
paper) can be formulated natively in terms of a presentable $2$-category
$1\Pr_{\mathcal C}$ together with its symmetric monoidal functor from a topos
$\mathcal B$?* The reference points are Section 2–3 of *Twisted ambidexterity in
equivariant homotopy theory* (henceforth **[TA]**) and the *Gestalten Notes*
(henceforth **[G]**), especially Chapter 10 (the $2$-category of kernels
$\mathbb K_{\mathcal D}$, transmutation, the dictionary) and Appendix B
(six-functor formalisms, suave/prim objects).

The punchline, stated once and then justified: **a presentably symmetric
monoidal $\mathcal B$-category $\mathcal C$ is the same datum as a presentable
six-functor formalism $\mathcal D$ on $\mathcal B$, and the entire content of
[TA] §2–§3 is the theory of *adjoint $1$-morphisms* (suave/prim objects, in the
Heyer–Mann sense) in its $2$-category of kernels $\mathbb K_{\mathcal D}=1\Pr_{\mathcal C}$.**
Under this identification:

| Parametrized category theory ([TA]) | Gestalten / six-functor language ([G]) |
|---|---|
| presentably monoidal $\mathcal B$-category $\mathcal C$ | presentable six-functor formalism $\mathcal D\colon\Span(\mathcal B)\to1\Pr$ |
| $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$, the $C^A$ | the $2$-category of kernels $\mathbb K_{\mathcal D}=1\Pr_{\mathcal C}=\mathcal O([{*}]_{\mathcal D})_2$ |
| free/cofree $\mathcal C[A]\simeq\mathcal C^A$ | the (self-dual) representable kernel $[A]$, $[A]\otimes[B]\simeq[A\times B]$ |
| classification $\Fun_{\mathcal C}(\mathcal C^A,\mathcal C^B)\simeq\mathcal C(A\times B)$ | $\Hom_{\mathbb K_{\mathcal D}}([A],[B])=\mathcal D(A\times B)$ |
| composition product $-\odot-$ | composition of kernels / Fourier–Mukai transforms |
| $\mathcal C$-linear functor $F_X$ for $X\in\mathcal C(A\times B)$ | the kernel/Fourier–Mukai transform $F_K$ |
| internal left adjoint in $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$ | left adjoint $1$-morphism in $\mathbb K_{\mathcal D}$ |
| left Costenoble–Waner dualizable object | suave/prim **object** (adjoint $1$-morphism) in $\mathbb K_{\mathcal D}$ |
| $A$ twisted $\mathcal C$-ambidextrous | $f\colon A\to{*}$ is $\mathcal D$-prim $\Leftrightarrow$ $[f]_{\mathcal D}$ is $0$-prim |
| relative dualizing object $D_f$ | co-dualizing complex $\delta_f=\pi_{2*}\Delta_{f!}\unit$ of a prim map |
| twisted norm map $\Nm_f\colon f_!(-\otimes D_f)\Rightarrow f_*$ | the prim/proper comparison $f_!\to f_*$ |
| Hopkins–Lurie $\mathcal C$-ambidextrous (truncated $f$) | $f$ is $\mathcal D$-proper $\Leftrightarrow$ $[f]_{\mathcal D}$ is $0$-proper |
| $m$-/parametrized semiadditivity | primness/properness of a class of maps |
| symmetric monoidal $F$ preserves twisted ambidexterity | a map of six-functor formalisms preserves prim/suave |

The remainder spells this out, flags one correction to the proposed
construction of $1\Pr_{\mathcal C}$, and records what is *not* captured (the
genuinely higher Stefanich layers).

**Part I** (§0–§9) turns $\mathcal C$ into a Gestalt and translates [TA] §2–§3
(twisted ambidexterity, Costenoble–Waner duality) into Gestalten. **Part II**
(§10–§12) asks the structural question — *which aspects of parametrized category
theory are faithfully represented inside the theory of Gestalten?* — setting the
twisted-ambidexterity application aside.

---

# Part I — Turning $\mathcal C$ into a Gestalt, and translating [TA] §2–§3

## 0. A correction: `Span(B)`, not `B^op`

The proposed definition was: regard $\mathcal C\colon\mathcal B^{op}\to\CAlg(1\Pr)$
as a commutative algebra in $\Fun(\mathcal B^{op},1\Pr)$ with Day convolution and
set $1\Pr_{\mathcal C}:=\Mod_{\mathcal C}(\Fun(\mathcal B^{op},1\Pr))$, with
$\mathcal B\to\Fun(\mathcal B^{op},1\Pr)\to1\Pr_{\mathcal C}$ (Yoneda, then free
module), $A\mapsto[A]$.

**As literally written this is the wrong $2$-category**, and the reason is
instructive. The free $\mathcal C$-module $[Y]=\mathcal C\otimes_{\mathrm{Day}}y(Y)$
on a representable computes, by the free–forgetful adjunction,
$$
\Hom_{1\Pr_{\mathcal C}}([X],[Y])=[Y](X)=(\mathcal C\otimes_{\mathrm{Day}}y(Y))(X).
$$
For the cartesian Day convolution on $\Fun(\mathcal B^{op},1\Pr)$ (the one for
which Yoneda $(\mathcal B,\times)\to(\Fun(\mathcal B^{op},1\Pr),\mathrm{Day})$ is
symmetric monoidal), the functor $-\otimes_{\mathrm{Day}}y(Y)$ has right adjoint
"restriction along $(-\times Y)\colon\mathcal B^{op}\to\mathcal B^{op}$", so it is
*left Kan extension* along $(-\times Y)$:
$$
(\mathcal C\otimes_{\mathrm{Day}}y(Y))(X)
=\operatorname*{colim}_{(b,\;b\times Y\to X)}\mathcal C(b)
\;\simeq\;\mathcal C(X^{Y}),
$$
the last step by cofinality of the terminal object $\mathrm{id}\colon X^{Y}\to X^{Y}$
of the indexing slice ($X^Y$ the exponential/internal hom of the topos
$\mathcal B$). So the naive construction gives
$\Hom([X],[Y])=\mathcal C(X^{Y})$, and in particular
$\Hom([{*}],[Y])=\mathcal C({*})=\Gamma(\mathcal C)$ independently of $Y$ —
clearly degenerate.

What we want is $\Hom([X],[Y])=\mathcal C(X\times Y)$ (this is the classification
theorem [TA, Thm. on $\Fun_{\mathcal C}(\mathcal C^A,\mathcal C^B)$], and the
definition of the kernel $2$-category [G, Def. of $K_{\mathcal D}$]). The
difference is *exactly* the shriek functoriality $f_!$: the Day convolution over
$\mathcal B^{op}$ only sees $(f^*,\otimes)$, whereas $\mathcal C(X\times Y)$ with
the composition product $\odot$ uses $\pr_!$. The correct ambient is therefore
one of the following equivalent things:

1. **Six-functor side.** $\mathcal C$ extends to a presentable six-functor
   formalism $\mathcal D\colon\Span(\mathcal B)\to1\Pr$ (see §1), and
   $$
   1\Pr_{\mathcal C}\;:=\;\mathbb K_{\mathcal D}
   \;=\;\Mod_{\mathcal D}\bigl(\Fun(\Span(\mathcal B),1\Pr)\bigr)
   $$
   is the $2$-category of kernels [G, Def. $\mathbb K_{\mathcal D}$]. Now
   $\Hom_{\mathbb K_{\mathcal D}}([X],[Y])=\mathcal D(X\times Y)=\mathcal C(X\times Y)$
   because objects of $\Span(\mathcal B)$ are self-dual.
2. **Parametrized side.** Work inside $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$,
   the $\mathcal C$-linear presentable $\mathcal B$-categories, and take the
   $C^A=\mathcal C^A$ (with $\mathcal C^A(B)=\mathcal C(A\times B)$) as the
   representables. This is [TA] §2 verbatim.

The slogan **"$\mathcal C$ is an algebra in $\Fun(\mathcal B^{op},1\Pr)$"** is
correct and useful — it is what makes $\mathcal C$ a *commutative algebra* and
gives the $(f^*,\otimes)$-functoriality — but to get the kernel $2$-category one
must base the module category on $\Span(\mathcal B)$ (equivalently, remember the
$f_!$). Everything below is written for $1\Pr_{\mathcal C}:=\mathbb K_{\mathcal D}$.

> **Open point.** Aoki's theorem [G, Thm. "$\PSh^{\mathcal V}(\tilde S^{op})\simeq\Mod_{\mathcal D}(\Fun(S,\mathcal V))$"]
> identifies $\mathbb K_{\mathcal D}$ with $1\Pr$-enriched presheaves on the small
> kernel $2$-category $K_{\mathcal D}$. It would be good to pin down the precise
> relation between $\mathbb K_{\mathcal D}$ and the Martini–Wolf ambient
> $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$: both contain the $C^A$ as their
> dualizable/atomic generators with the same hom-objects $\mathcal C(A\times B)$,
> and I expect them to agree (or for one to be a localization of the other), but
> I have not checked that the cocompletions match on the nose.

---

## 1. The dictionary at the level of data

A **presentably symmetric monoidal $\mathcal B$-category** is, by
[TA, Def. of presentably sym. mon. $\mathcal B$-category], a limit-preserving
$\mathcal C\colon\mathcal B^{op}\to\CAlg(1\Pr)$ such that every $f^*$ has a left
adjoint $f_!$ satisfying base change and the *left projection formula*. These are
*exactly* Mann's hypotheses [G, Thm. (Mann's construction)] for building a
six-functor formalism, with the wide subcategory $E$ of shriekable maps equal to
**all** of $\mathcal B$ and the $f_!$'s playing the role of the exceptional
pushforwards. Hence:

$$
\boxed{\;\{\text{pres. sym. mon. }\mathcal B\text{-categories}\}
\;\simeq\;\{\text{presentable six-functor formalisms on }(\mathcal B,\mathrm{all})\}\;}
$$
$$
\mathcal C\;\longleftrightarrow\;\mathcal D=\bigl(\Span(\mathcal B)\xrightarrow{\ \mathcal D\ }1\Pr\bigr),
\qquad \mathcal D(X)=\mathcal C(X),\quad \mathcal D(f^{\mathrm{back}})=f^*,\quad \mathcal D(f^{\mathrm{fwd}})=f_!.
$$

(The "Wirthmüller context" / "presentable pullback formalism" terminology in
[TA] is precisely the one-line summary of this fact.) This $\mathcal D$ has the
special feature that $f_!\dashv f^*$ for *every* $f$ — every map is simultaneously
$!$-able and $*$-able with $f_!$ a genuine left adjoint to $f^*$. That is what
makes the formalism "presentable" and is the source of the closure properties in
[TA, Prop. closure of twisted ambidextrous maps].

The transmutation $[-]_{\mathcal D}\colon\mathcal B\to\Gest$ of [G] sends $X$ to
the Gestalt $[X]_{\mathcal D}=\Gest(A_{\mathcal D,X})$, whose Stefanich ring has
bottom layers
$$
\mathcal O([X]_{\mathcal D})_1=\mathcal D(X)=\mathcal C(X),
\qquad
\mathcal O([X]_{\mathcal D})_2=\mathbb K_{\mathcal D,X}=1\Pr_{\pi_X^*\mathcal C}.
$$
So $\Gamma(\mathcal C)=\mathcal C(1)$ is the height-$1$ algebra of $[{*}]_{\mathcal D}$
and $1\Pr_{\mathcal C}$ is its height-$2$ algebra. The functor
$\mathcal B\to1\Pr_{\mathcal C}$, $A\mapsto C^A=[A]$, is the symmetric monoidal,
finite-product-preserving functor recording the "geometry" of $\mathcal B$ inside
the coefficient $2$-category — it is the $2$-categorical shadow of
$[-]_{\mathcal D}$.

---

## 2. [TA] §2 is the construction of the kernel $2$-category

Run down [TA] §2 and read each statement in $\mathbb K_{\mathcal D}$.

**Free = cofree, and self-duality.** [TA, Cor. $\mathcal C[A]\simeq\mathcal C^A$]
and [TA, Cor. $\mathcal C[A]$ is self-dual] say the free and cofree
$\mathcal C$-linear $\mathcal B$-categories on $A$ agree and are self-dual, with
duality datum
$\mathcal C[A]\otimes_{\mathcal C}\mathcal C[A]\simeq\mathcal C[A\times A]\xrightarrow{\Delta^*}\mathcal C[A]\xrightarrow{A_!}\mathcal C$.
Natively: in $\mathbb K_{\mathcal D}$ the representable $[A]$ is the free
$\mathcal D$-module on $A\in\Span(\mathcal B)$, every object of $\Span(\mathcal B)$
is self-dual, the embedding is symmetric monoidal, hence
$$
[A]^\vee\simeq[A],\qquad [A]\otimes[B]\simeq[A\times B]
$$
[G, §"category of kernels"]. The evaluation $A_!\circ\Delta^*$ of [TA] is
literally the counit of this self-duality, with $A_!=\pr_!$ for $A\to{*}$ and
$\Delta^*$ the diagonal restriction.

**Classification of $\mathcal C$-linear functors.** [TA, Thm. classification]:
$$
\Fun_{\mathcal C}(\mathcal C^A,\mathcal C^B)\;\simeq\;\mathcal C(A\times B),
\qquad X\mapsto F_X=\pr_{B!}(\pr_A^*(-)\otimes X).
$$
This *is* the hom-category of the kernel $2$-category,
$\Hom_{\mathbb K_{\mathcal D}}([A],[B])=\mathcal D(A\times B)$, and $F_X$ is the
Fourier–Mukai transform $F_K=(\pi_2)_!(\pi_1^*(-)\otimes K)$ [G, Def. $K_{\mathcal D}$
and the "smoothness via kernels" discussion]. The unit objects
$U_A=\Delta_!\unit_A\in\mathcal C(A\times A)$ [TA, Def. composition product] are the
identity $1$-morphisms $\Delta_{f!}\unit_X$ of $K_{\mathcal D}$. The composition
product
$$
Y\odot X=\pr_{AC!}(\pr_{AB}^*X\otimes\pr_{BC}^*Y)
$$
[TA, Def. composition product] is *verbatim* the composition law of kernels
[G, Def. $K_{\mathcal D}$, $N\circ M=(\pi_{13})_!(\pi_{12}^*M\otimes\pi_{23}^*N)$].
[TA, Lem. $F_{Y\odot X}\simeq F_Y\circ F_X$] is then the statement that
$\Psi_{\mathcal D}\colon K_{\mathcal D}\to\Cat$, $[A]\mapsto\mathcal C(A)$,
$K\mapsto F_K$, is a $2$-functor.

So: **[TA] §2 = the construction and basic structure of the (small) kernel
$2$-category $K_{\mathcal D}$, and of its $1\Pr$-enriched cocompletion
$\mathbb K_{\mathcal D}=1\Pr_{\mathcal C}$, restricted to the representable
objects $[A]=\mathcal C^A$.** Indeed [TA] already flags this: [TA, Rmk. on
$\mathcal Ex$] identifies the homotopy bicategory of the $\mathcal C^A$'s with the
May–Sigurdsson bicategory $\mathcal Ex$, which is exactly the homotopy bicategory
of $K_{\mathcal D}$.

**$\mathcal C$-linear natural transformations** [TA, Cor. classifying
$\Nat_{\mathcal C}(F,G)\simeq\Hom_{\mathcal C(A)}(D_F,D_G)$] are the $2$-morphisms
of $\mathbb K_{\mathcal D}$ between Fourier–Mukai transforms, i.e. maps of kernels.

---

## 3. Internal adjunctions and Costenoble–Waner duality = suave/prim objects

This is the heart of the translation.

**Internal left adjoints.** A $\mathcal C$-linear functor $F\colon\mathcal D\to\mathcal E$
is an *internal left adjoint* [TA, Def.] iff it is a left adjoint $1$-morphism in
the $2$-category $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$, equivalently in
$\mathbb K_{\mathcal D}$ when $\mathcal D,\mathcal E$ are representable. The
criterion [TA, Lem. criterion for internal left adjoint] (right adjoint preserves
colimits + projection formula) is exactly the condition for an adjunction of
$1$-morphisms in a $2$-category whose hom-objects are presentable.

**Costenoble–Waner duality $=$ adjoint $1$-morphisms.** [TA, Lem. CW as internal
left adjoint]: $X\in\mathcal C(A\times B)$ is left Costenoble–Waner dualizable iff
$F_X\colon\mathcal C^A\to\mathcal C^B$ is an internal left adjoint. Natively: the
$1$-morphism $X\colon[A]\to[B]$ in $\mathbb K_{\mathcal D}$ is a **left adjoint**.
This is precisely the Heyer–Mann notion of a *suave/prim object* [G, Def. suave
and prim objects]:

> $A\in\mathcal D(X)$ is **$f$-suave** if, as a $1$-morphism $X\to Y$ in
> $K_{\mathcal D,Y}$, it is a left adjoint; **$f$-prim** if, as a $1$-morphism
> $Y\to X$, it is a left adjoint.

Costenoble–Waner duality is the *absolute* ($Y={*}$) version of this. The various
characterizations match one-for-one:

- [TA, Lem. characterization of CW duality] (testing $\epsilon$ on
  $\Hom(W,Z\odot X)\to\Hom(W\odot Y,Z)$) $=$ the unit/counit triangle-identity
  characterization of an adjunction of $1$-morphisms.
- The **weak dual** $D^{CW}_B(X)=\pr_{2*}\iHom(\pr_1^*X,\Delta_!\unit_B)$
  [TA, Def. weak CW dual] is the lax/oplax candidate right adjoint; [TA, Lem. CW
  via weak dual] is "$X$ is dualizable iff the candidate counit is an
  equivalence." On the Gestalten side this is the *relative Verdier/prim dual*
  $\PD_f$/$\SD_f$ and the reflexivity statement [G, Prop. reflexive duality],
  $f_!(\PD_f(A)\otimes-)\simeq f_*\iHom(A,-)$.
- [TA, Prop. CW-dualizable objects form a thick subcategory] (closed under
  retracts; stable subcategory when $\mathcal C$ fiberwise stable) is the standard
  fact that suave/prim objects are closed under retracts and (in the stable
  setting) form a thick subcategory of $\mathcal D(X)$.
- The preservation lemmas [TA, Lem. preservation of CW duality under
  $(f\times1)^*,(1\times g)_!,\dots$] are the suave/prim base-change relations
  [G, Lem. base change for suave and prim], together with "adjoint $1$-morphisms
  compose and are preserved by $2$-functors."

So **Costenoble–Waner duality is exactly the theory of dualizable
(=adjoint) $1$-morphisms in the kernel $2$-category $\mathbb K_{\mathcal C}$** —
i.e. Heyer–Mann's suave/prim *objects*. [TA] reconstructs May–Sigurdsson's "duality
in a closed symmetric bicategory" as duality in the homotopy bicategory of
$1\Pr_{\mathcal C}$.

The fiberwise-vs-CW comparisons are also clarified by this: [TA, Lem. CW
dualizable in $\mathcal C(A\times1)$ iff dualizable in $\mathcal C(A)$] is the
statement that an object concentrated on a "constant" leg is a left adjoint
$1$-morphism iff it is $\otimes$-dualizable in the monoidal hom-category — the
$1$-categorical shadow living in $\End_{\mathbb K}([A])\supseteq\mathcal C(A)$.

---

## 4. Twisted ambidexterity = primness = $0$-primness

Now specialize the suave/prim object $X$ to a unit, which turns *object*-level
conditions into *morphism*-level conditions [G, Def. suave and prim morphisms:
"$f$ is $\mathcal D$-suave if $\unit_X\in\Suave_f(X)$", etc.].

**The core equivalence.** For $A\in\mathcal B$ and $f\colon A\to{*}$:
$$
A\text{ twisted }\mathcal C\text{-ambidextrous}
\iff A^*\colon\mathcal C\to\mathcal C^A\text{ is an internal left adjoint}
\iff \unit_A\in\mathcal C(1\times A)\text{ is left CW-dualizable}
$$
[TA, Prop. twisted ambidexterity in terms of norm map; Prop. twisted ambidexterity
vs CW]. The object $\unit_A$ is the $1$-morphism $[{*}]\to[A]$ (direction
$Y={*}\to X=A$), so "$\unit_A$ is a left adjoint $1$-morphism $Y\to X$" is, by
definition, "$\unit_A$ is $f$-**prim**", i.e. $f$ is $\mathcal D$-prim. Via the
dictionary [G, Lem. dictionary suave/prim], $\mathcal D$-prim $\Leftrightarrow$
$[f]_{\mathcal D}$ is $0$-prim. Hence
$$
\boxed{\;A\text{ twisted }\mathcal C\text{-ambidextrous}\iff f\colon A\to{*}\text{ is }\mathcal D\text{-prim}\iff[f]_{\mathcal D}\text{ is }0\text{-prim}.\;}
$$
For a general map $f\colon A\to B$ one passes to $\mathcal B_{/B}$ exactly as in
[TA, Def. relative twisted norm map] and [G, §Transmutation] (the kernel
construction of the restricted formalism $\mathcal D_B$); the equivalence
relativizes verbatim.

This confirms the original conjecture. The reason "left dual $\leftrightarrow$
right adjoint" looks twisted in [TA, footnote] is the same reason
Heyer–Mann's prim object is "a left adjoint $Y\to X$ = a right adjoint $X\to Y$":
it is the self-duality $K_{\mathcal D}\simeq K_{\mathcal D}^{op}$.

**Relative dualizing object = co-dualizing complex.** [TA, Def. relative
dualizing object]: $D_f=\pr_{1*}(\Delta_f)_!\unit_A$. This is *exactly* the
co-dualizing complex of a prim map [G, Rmk. "$\delta_f\simeq\pi_{2*}\Delta_{f!}\unit_X$"]:
$$
D_f=\delta_f=\PD_f(\unit_A).
$$
(The suave analogue $\omega_f=\SD_f(\unit_X)=f^!\unit$ is the *other* duality —
the smooth/Wirthmüller/Atiyah side; twisted ambidexterity lives entirely on the
prim/proper side.)

**Twisted norm map = prim comparison.** The twisted norm map
$\Nm_f\colon f_!(-\otimes D_f)\Rightarrow f_*$ [TA, Def. twisted norm map] is the
canonical comparison attached to a prim map. Its universal property [TA, Prop.
universal property of twisted norm map] — that $f_!(-\otimes D_f)$ is the terminal
$\mathcal C$-linear approximation to $f_*$ — is the statement that the prim dual
$\PD_f$ corepresents the relevant mapping object, i.e. the adjunction
$f_!(\PD_f(\unit)\otimes-)\simeq f_*$ of [G, Prop. reflexive duality (2)].
"Twisted ambidextrous" = "$\Nm_f$ is an equivalence" = "the prim comparison is an
equivalence" = "$f$ is $\mathcal D$-prim and the dualizing data is invertible in
the relevant sense" — but here, because $f_!\dashv f^*$ always, primness alone
already gives the equivalence.

**Closure properties.** [TA, Prop. closure of twisted ambidextrous maps] (closed
under composition, base change, disjoint unions, products; a local class) is the
conjunction of: prim maps are closed under composition and base change [G, Prop.
prim properties; Lem. suave/prim base change], and the Gestalten descent statement
[G, Cor. étale descent of properties] that $n$-primness can be checked after an
effective-epimorphism base change. The "local class" property is precisely the
descent clause.

---

## 5. Hopkins–Lurie ambidexterity = properness = $0$-properness; the tower

[TA] §3.2 relates twisted ambidexterity to the Hopkins–Lurie norm and to higher
semiadditivity through *iterated diagonals*. This is the iterated-codiagonal
structure of properness.

[TA, Prop. ambidexterity vs twisted ambidexterity]: for $n$-truncated $f$, $f$ is
$\mathcal C$-ambidextrous (Hopkins–Lurie) iff each iterated diagonal
$\Delta^k(f)$, $0\le k\le n+1$, is twisted $\mathcal C$-ambidextrous. Translating
each clause by §4:
$$
f\ \mathcal C\text{-ambidextrous (HL)}
\iff \Delta^k(f)\ \mathcal D\text{-prim for all }k
\iff f\ \mathcal D\text{-proper}
\iff [f]_{\mathcal D}\ 0\text{-proper}
$$
[G, Def. proper morphism: "$f$ prim and $\Delta_f$ proper"; Cor. dictionary étale/proper].
The HL "weakly ambidextrous" notion is "$\Delta f$ is $\mathcal C$-ambidextrous",
i.e. "$\Delta_f$ is $\mathcal D$-proper", and the trivialization $D_f\simeq\unit_A$
for weakly ambidextrous $f$ [TA, Prop. (3)] is the statement that the
co-dualizing complex of a map with proper diagonal is the unit. The HL norm map
$\Nm_f^{HL}\colon f_!\to f_*$ recovered in [TA, Prop. (3)] is the proper comparison
$f_!\to f_*$ [G, Prop. characterization of étale/properness, clause (c$'$)].

Consequently:

- **Higher semiadditivity.** $\mathcal C$ is $m$-semiadditive iff every $m$-finite
  space is twisted ambidextrous [TA, Cor.] $=$ every map "induced by an $m$-finite
  space" is $\mathcal D$-proper. The induction on $m$ in Hopkins–Lurie is the
  induction on iterated diagonals in the definition of properness.
- **Parametrized semiadditivity** (Nardin; Cnossen–Lenz–Linskens) [TA, Cors.]:
  $\mathcal C$ is $P$-semiadditive iff it is fiberwise semiadditive and every map
  in the (atomic orbital) class $P$ is twisted ambidextrous $=$ every map in $P$
  is $\mathcal D$-prim/proper. So a semiadditivity hypothesis on a parametrized
  category is a *properness hypothesis on a class of maps in the associated
  six-functor formalism*.

**Why a degree-$0$ phenomenon captures an infinite tower.** This is the
conceptually satisfying part. A priori Hopkins–Lurie ambidexterity is an infinite
tower of conditions (one per iterated diagonal). In the Gestalten packaging the
*whole tower lives at height $0$*: [G, §Dictionary] observes that for any
$[f]_{\mathcal D}$ "the comparison is concentrated entirely at the bottom layer",
because the kernel $2$-category is $2$-affine and every higher relative pullback
is automatically ambidextrous (this is [G, Cor. $f^*$ is $2$-proper and $1$-prim]
together with the ambidexterity engine [G, Prop. ambidexterity of Stefanich rings],
"$f_{m,\sharp}\simeq f_{m,*}$ for $m\ge n+1$"). The only non-automatic conditions
of $0$-prim/$0$-proper sit at level $m=0$ and concern the unit kernel $\unit_A$ —
which is exactly $D_f$/$\unit_A$ and the twisted norm map. **Twisted ambidexterity
is the level-$0$ datum of the transmuted Gestalt; the higher Stefanich layers are
forced.**

---

## 6. The ambidexterity engine

[TA, Prop. ambidexterity vs twisted ambidexterity] is, on the Gestalten side, an
instance of the abstract ambidexterity proposition [G, Prop. ambidexterity of
Stefanich rings]:

> If $f$ and $\nabla_f$ are $n$-prim then $f$ is $(n+1)$-suave; if $f$ is
> $n$-proper then $f$ is $(n+1)$-étale; dually for suave $\to$ prim; and in all
> cases $f_{m,\sharp}\simeq f_{m,*}$ for $m\ge n+1$.

The "$f_{m,\sharp}\simeq f_{m,*}$" *is* the norm equivalence. So [TA]'s passage
"twisted ambidexterity of $f$ and its diagonal $\Rightarrow$ a norm equivalence
$f_!\simeq f_*$ one categorical level up" is the $n=0$ shadow of this engine; the
underlying general statement is the Hopkins–Lurie-style ambidexterity result
[G, Prop. general ambidexterity], abstracted away from the geometry. The fact that
$\mathcal C$-ambidexterity propagates up the tower of diagonals is the fact that
$n$-properness implies $(n+1)$-étaleness.

This also reframes **Klein's dualizing spectrum** and the genuine-equivariant
examples of [TA] §3: $D_A=\delta_f$ is the co-dualizing complex of $A\to{*}$, and
$A_!\unit_A$ being dualizable with dual $A_!D_A$ [TA, Cor.] is the statement that
the prim pushforward of the unit along a prim map is a dualizable object — the
$1$-categorical residue of $[A]\in\mathbb K_{\mathcal C}$ being a dualizable
($=$ self-dual) object whose endomorphisms compute $A_!\unit_A$.

---

## 7. Formal inversions and the construction of coefficient systems

[TA] §2.3 (formal inversions $\mathcal C\to\mathcal C[S^{-1}]$, after
Robalo/Hoyois) is a *construction* of new presentably monoidal $\mathcal B$-categories
rather than a *property*, so its reflection in Gestalten is at the level of maps
of Gestalten:

- A formal inversion is a map $\mathcal C\to\mathcal C[S^{-1}]$ in
  $\CAlg(\Pr^L(\mathcal B))$, hence a map of six-functor formalisms
  $\mathcal D\to\mathcal D[S^{-1}]$, hence a map of Stefanich rings
  $A_{\mathcal D[S^{-1}],*}\to A_{\mathcal D,*}$ / of Gestalten
  $[{*}]_{\mathcal D[S^{-1}]}\to[{*}]_{\mathcal D}$.
- The universal property (invert the objects of $S$) is a *smashing /
  idempotent-algebra-type* condition on this map. In the Gestalten dictionary the
  relevant vocabulary is idempotent algebras = closed immersions and idempotent
  coalgebras = open immersions [G, Ch. injections of Gestalten]; inverting a set
  of objects is the open-immersion/smashing-localization side. (Compare the
  parallel discussion of smashing localizations in the companion note
  *Thoughts Zariski*.)
- The **motivic** instance is the load-bearing example on both sides:
  $\mathrm{SH}$ is built from $\mathrm{SH}^{\mathrm{eff}}$ (or from spaces) by
  formally inverting $\mathbb P^1$/the Tate twist, and the corresponding Gestalt
  $[\Spec\mathbb Z]_{\mathrm{SH}}$ is the motivic Gestalt of [G, Ch. universality
  of the motivic Gestalt]. So [TA] §2.3 is precisely the parametrized engine that
  produces motivic-type coefficient systems, and its universal property is the
  $1$-categorical core of the motivic Gestalt's universal property.

This suggests a clean question (§9): is the parametrized formal inversion
$\mathcal C\mapsto\mathcal C[S^{-1}]$ corepresented at the level of Gestalten by a
ring-Gestalt construction in the sense of [G, §Ring Gestalten], i.e. is it
"transmutation of an inversion"?

---

## 8. What is and is not captured

**Captured (all at height $\le 0$ of the transmuted Gestalt).** Everything in
[TA] §2–§3 is the theory of the bottom two layers
$\bigl(\mathcal C(X),\,1\Pr_{\mathcal C,X}\bigr)$ of $[X]_{\mathcal D}$ and of
adjoint $1$-morphisms therein:

- §2 = construction of $\mathbb K_{\mathcal C}=1\Pr_{\mathcal C}$ and the
  $\mathcal C^A=[A]$ (classification, composition product, self-duality);
- §3.1 = prim objects / co-dualizing complexes / the prim comparison (twisted norm);
- §3.1 (Costenoble–Waner) = suave/prim *objects* = adjoint $1$-morphisms;
- §3.2 = primness/properness and their iterated-diagonal structure (HL
  ambidexterity, semiadditivity);
- §3 closure/preservation = base change + descent + functoriality of $1$-morphism
  adjunctions.

The topos $\mathcal B$ enters *only* through the symmetric monoidal
finite-product-preserving functor $\mathcal B\to1\Pr_{\mathcal C}$,
$A\mapsto[A]=\mathcal C^A$. In this precise sense, **parametrized category theory
over $\mathcal B$ with coefficients in $\mathcal C$ is the same as the $1$- and
$2$-morphism theory of $1\Pr_{\mathcal C}$ equipped with $\mathcal B\to1\Pr_{\mathcal C}$**,
and twisted ambidexterity/CW duality is its "adjoint $1$-morphism" fragment.

**Not captured by twisted ambidexterity (but visible in the Gestalt).** The
Gestalt $[X]_{\mathcal D}$ carries an entire Stefanich tower
$\mathcal C(X),\ 1\Pr_{\mathcal C,X},\ \mathbb K_{\mathcal D^{(2)},X},\dots$, and
notions of $n$-prim/$n$-suave for all $n$. The twisted-ambidexterity formalism
only ever probes $n=0$. The higher $n$ are not vacuous in general — they are the
content of the iterated kernel construction [G, Constr. iterated categories of
kernels] forced in to make the Künneth formula hold — but for a *fixed*
$\mathcal C$ they are automatically ambidextrous over the base, by $2$-affineness
[G, Cor. $f^*$ is $2$-proper and $1$-prim]. The genuinely new information at
height $\ge1$ appears only when one varies the formalism or asks whether the
Künneth formula $\mathcal C(X)\otimes_{\mathcal C(*)}\mathcal C(Y)\to\mathcal C(X\times Y)$
holds [G, Cor. $L_{\mathcal D}$ is an equivalence iff Künneth]; failure of Künneth
is exactly what obstructs $1$-suaveness of $[f]_{\mathcal D}$ [G, Rmk. Künneth
fails], and is invisible to [TA].

**Genuinely more general in [G].** $\mathcal B$ a topos and $E=\mathrm{all}$ is a
special case: the Gestalten formalism allows an arbitrary geometric category $C$
with a proper subcategory $E$ of shriekable maps (so not every map is $!$-able),
and it iterates the kernel construction to all heights. The "presentable"
restriction $f_!\dashv f^*$ for all $f$ — built into the notion of a presentable
$\mathcal B$-category — is what collapses the difference between $!$ and $*$
functoriality and lets [TA] stay at a single categorical level.

---

## 9. Things to nail down / next steps

1. **$\mathbb K_{\mathcal D}$ vs $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$.** Prove
   (or find the obstruction to) an equivalence between the kernel $2$-category
   $\mathbb K_{\mathcal D}=\Mod_{\mathcal D}(\Fun(\Span\mathcal B,1\Pr))$ and the
   Martini–Wolf ambient $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$, compatibly with
   the two embeddings of the $\mathcal C^A$. Both are $1\Pr$-atomically generated
   by the (self-dual) $[A]$ with $\Hom([A],[B])=\mathcal C(A\times B)$, so this
   should reduce to comparing the two cocompletions. If they agree, "$1\Pr_{\mathcal C}$"
   is unambiguous.
2. **A native, $B^{op}$-only construction?** Is there a corrected Day-type
   description of $\mathbb K_{\mathcal D}$ using only $\mathcal C\colon\mathcal B^{op}\to\CAlg(1\Pr)$
   *plus its left adjoints*, without explicitly invoking $\Span(\mathcal B)$?
   Concretely: $\mathbb K_{\mathcal D}=\Mod_{\mathcal C}(\Fun(\mathcal B^{op},1\Pr))$
   fails because Day convolution ignores $f_!$ and returns $\mathcal C(X^Y)$; but
   the left adjoints are part of $\mathcal C$ as a presentable $\mathcal B$-category,
   so the shriek functoriality is recoverable. Making $1\Pr_{\mathcal C}$ from
   that data directly (rather than via $\Span$) would be the cleanest possible
   statement of "$1\Pr_{\mathcal C}$ from $\mathcal C$".
3. **The relative norm as a single $2$-morphism.** Express the twisted norm map
   $\Nm_f$ and its universal property purely as a $2$-cell in $\mathbb K_{\mathcal C}$
   (the counit of the prim adjunction $\unit_A\dashv D_A$ in
   $\End_{\mathbb K}([A])$), so that [TA, Prop. universal property] becomes a
   one-line statement about the prim dual. This is essentially [G, Prop. reflexive
   duality], specialized; worth writing out to confirm the coherence matches.
4. **Formal inversion as transmutation.** Pin down whether
   $\mathcal C\mapsto\mathcal C[S^{-1}]$ is "transmutation of an inversion of ring
   Gestalten" (§7), tying [TA] §2.3 to [G, §Ring Gestalten] and the motivic
   universal property.
5. **Suave side.** [TA] is entirely about the prim/proper side (twisted
   ambidexterity, $D_f=\delta_f$). The suave/smooth side ($\omega_f=f^!\unit$,
   Wirthmüller/Atiyah duality, $f^!\simeq\omega_f\otimes f^*$) is equally native
   to $\mathbb K_{\mathcal C}$ but does not appear in [TA]. For a *presentable*
   $\mathcal B$-category, where $f_!\dashv f^*$ always, a map is automatically
   "$1$-prim and $1$-étale" after one kernel step [G, Cor. $f^*$ is $2$-proper and
   $1$-prim], so suaveness of $[f]_{\mathcal D}$ at height $0$ is the dual
   question "is $\unit_A$ a *suave* object", i.e. "is $f$ $\mathcal D$-suave". It
   would round out the picture to develop the suave/Wirthmüller analogue of
   twisted ambidexterity in the parametrized language and check it matches
   $0$-suaveness.

---

# Part II — Which of parametrized category theory lives inside Gestalten?

The goal of Part II is structural and independent of the twisted-ambidexterity
application: *how much of the Martini–Wolf theory of presentable
$\mathcal B$-categories can be faithfully reformulated inside the theory of
Gestalten?* §10 is the first step — encoding presentably symmetric monoidal
$\mathcal B$-categories as pairs $(\mathbb M, j)$. §11 reformulates the standard
constructions (base change, constant categories, slices, functor categories, the
unit $\Omega_{\mathcal B}$, tensor products) geometrically. §12 answers three
questions: a native Gestalt encoding of $j$, a "Gestalten under $\mathcal B$" into
which $\Pr^L(\mathcal B)$ embeds, and a structural recovery of the classification
$\Fun_{\mathcal C}(\mathcal C^A,\mathcal C^B)\simeq\mathcal C^{A\times B}$. §§13–15
then name the structural picture: §13 identifies the ambient as the **sheaves of
categories** $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$, into which the "affine" modules
$\Mod_{\Gamma(\mathcal C)}(1\Pr)$ embed *fully faithfully but not surjectively*
(Martini–Wolf), with the Künneth locus as the image — the correct home for the
Künneth gap; §14 recovers the topos $\mathcal B$ as the **small étale site** of the
Gestalt; and §15 places everything as the $n=2$ row of a **Stefanich ladder** in
which $\mathrm{QCoh}\subsetneq\mathrm{ShvCat}$ at every height. §16 collects the open
ends.

The unifying slogan, made precise across §11–§12:
$$
\mathcal C\;\longmapsto\;\mathfrak M_{\mathcal C}
\qquad\text{is a fully faithful embedding}\qquad
\CAlg(\Pr^L(\mathcal B))\;\hookrightarrow\;\Gest_{/\Spec(\mathcal B)},
$$
under which the standard operations become geometric operations on Gestalten over
the $1$-affine Gestalt $\Spec(\mathcal B)$.

## 10. Recovering $\mathcal C$ from Gestalten: the span $2$-category and a recognition principle

The previous sections went $\mathcal C\rightsquigarrow1\Pr_{\mathcal C}$. This
section goes the other way: *which* presentable symmetric monoidal $2$-categories
$\mathbb M$ with a functor from $\mathcal B$ are exactly the $1\Pr_{\mathcal C}$,
so that $\mathcal C$ is faithfully recovered?

### 10.1 The honest data is a span-$2$-category functor

A presentable $\mathcal B$-category carries *more* than its underlying
six-functor formalism $\mathcal D\colon\Span(\mathcal B)\to1\Pr$: it remembers the
adjunction $f_!\dashv f^*$ for every $f$, which a bare functor out of the
$1$-categorical $\Span(\mathcal B)$ does not see. That adjunction is the data of a
lax symmetric monoidal $2$-functor out of the **span $2$-category** [G, App. B.4;
CLL_Span2] with $I=\mathrm{all}$:
$$
\mathcal C\colon\Span_2(\mathcal B;\ \mathrm{all},\ I{=}\mathrm{all},\ P{=}\simeq)\longrightarrow1\Pr,
$$
whose $2$-cells (spans of spans) carry the units/counits exhibiting each
$f_!=f_\sharp$ as left adjoint to $f^*$, with base change and projection formula.
The right adjoints $f_*$ come for free from presentability of $1\Pr$.

There are thus exactly two honest ways to record the data of a presentable
$\mathcal B$-category:

> Either keep the **functor out of $\mathcal B^{op}$** (the Martini–Wolf packaging
> $\mathcal C\colon\mathcal B^{op}\to\CAlg(1\Pr)$, in which each $f^*$ comes with
> its adjoints), or keep the **$2$-functor out of $\Span_2(\mathcal B;\mathrm{all},\mathrm{all},\simeq)$**.
> Recording only the underlying $1$-categorical six-functor formalism
> $\Span(\mathcal B,\mathrm{all})\to1\Pr$ does **not** suffice: it forgets the
> adjunction $f_!\dashv f^*$ (which is genuine structure — its units/counits and
> their coherence with composition — not merely a property of a bare functor).

**Correction to an earlier draft.** It is tempting to try to characterize the
extra data as a *property* of the underlying six-functor formalism — "every map
is cohomologically étale", since $f_!\dashv f^*$ forces $f^!\simeq f^*$. This is
**wrong over a whole topos**: étaleness in the sense of [G, Def. cohomologically
étale] is only defined for *truncated* maps (the recursion over iterated
diagonals must terminate), and a general map of $\mathcal B$ is not truncated. So
the étale/$0$-étale vocabulary cannot carry this characterization, and one really
must keep the $2$-functor (or the $\mathcal B^{op}$-functor) rather than a property
of its $1$-categorical shadow. The orthogonality remark still stands at the level
of the *transmutation* of individual truncated maps: the suave/smooth side
(ambient $f^!\simeq f^*$) is separate from the prim/$0$-prim side (twisted
ambidexterity, §4).

### 10.2 Recognition principle for $(\mathbb M, j)$

Let $\mathbb M\in\CAlg(2\Pr)$ be a presentable symmetric monoidal $2$-category
(equivalently a $2$-affine Gestalt) and $j\colon\mathcal B\to\mathbb M$ a functor.
Consider:

1. **(Monoidal $+$ cocontinuous)** $j$ is symmetric monoidal $(\mathcal B,\times)\to(\mathbb M,\otimes)$ and preserves colimits.
2. **(Atomic dualizable generation)** each $j(A)$ is self-dual (hence dualizable) and $1\Pr$-atomic, and the $j(A)$ generate $\mathbb M$ under colimits and the $1\Pr$-tensoring.
3. **(Base change)** each $1$-morphism $j(f)$ admits a right adjoint in $\mathbb M$, and $j$ sends pullback squares in $\mathcal B$ to vertically right-adjointable squares in $\mathbb M$.

**Recovery.** Put $\mathcal C(A):=\Hom_{\mathbb M}(j(A),\unit_{\mathbb M})$ with
$f^*:=\Hom(j(f),\unit)=-\circ j(f)$. *Conjecturally* this is an equivalence
$$
\{\text{pres. sym. mon. }\mathcal B\text{-categories}\}\;\simeq\;\{(\mathbb M,j)\text{ satisfying (1)–(3)}\},
$$
inverse to $\mathcal C\mapsto(1\Pr_{\mathcal C},\ A\mapsto\mathcal C^A=[A])$.

What each clause does (and which [TA]-axioms are automatic vs imposed):

- **(1)** makes each $\mathcal C(A)=\Hom(j(A),\unit)$ presentably symmetric
  monoidal (as $A\in\mathcal B$ is a commutative algebra via its diagonal and $j$
  is monoidal, $j(A)\in\CAlg(\mathbb M)$, so $\Hom(\unit,j(A))\in\CAlg(1\Pr)$),
  makes $f^*$ symmetric monoidal, and makes $\mathcal C$ a **sheaf**
  (limit-preserving), since $\Hom(j(-),\unit)$ turns the colimits $j$ preserves
  into limits. The left adjoints $f_!$ and right adjoints $f_*$ on $\mathcal C$
  then exist *automatically* (adjoint functor theorem, homs of $\mathbb M$
  presentable), so their bare existence is not the content.
- **(2)** forces $\mathbb M$ to be the $1\Pr$-enriched-presheaf cocompletion of
  the kernel category $K=\{j(A)\}$, i.e. $\mathbb M\simeq1\Pr_{\mathcal C}$ — this
  is what makes the encoding *faithful*. Self-duality of $j(A)$ also makes the
  **left projection formula automatic** (the [TA] observation: projection formula
  is free for dualizable objects).
- **(3)** is the genuine content. It is **base change**, and it is literally
  [TA, Prop. $\mathcal C[A]\simeq\mathcal C^A$, part (2)] ("$j$ takes pullbacks to
  vertically right-adjointable squares"). The clause "$j(f)$ has a right adjoint"
  is **exactly the extra $f_!\dashv f^*$ datum**: $j(f)=f_!$ as a $1$-morphism,
  with right adjoint $f^*$. For a generic six-functor formalism the kernel
  $f_!\colon[A]\to[B]$ has *no* right adjoint in $\mathbb K_{\mathcal D}$;
  requiring one is the upgrade to $\Span_2$.

**Sanity check** ($\mathcal B=\mathrm{Spc}$, $\mathcal C=\mathrm{Sp}$,
$\mathbb M=\Pr^L_{\mathrm{st}}$, $j(A)=\mathrm{Sp}^A$): $j$ is symmetric monoidal
cocontinuous; $\mathrm{Sp}^A$ is self-dual atomic and the $\mathrm{Sp}^A$ generate
$\Pr^L_{\mathrm{st}}$; $j$ sends pullbacks of spaces to right-adjointable squares
(base change for local systems); and $\Hom(\mathrm{Sp}^A,\mathrm{Sp})=\mathrm{Sp}^A=\mathcal C(A)$. ✓

### 10.3 Caveats

- Necessity of (1)–(3) and the recovery formula are solid; **sufficiency** (that
  (1)–(3), with no further clause, reconstruct a genuine presentable
  $\mathcal B$-category with all higher base-change coherence) is at the level of
  a precise conjecture, to be obtained by reading [TA, §2] backwards.
- **What is *strictly stronger* than (3): the Künneth condition.** There is always
  a canonical *assembly* (Beck–Chevalley) map
  $$
  j(A)\otimes_{j(C)}j(B)\ \longrightarrow\ j(A\times_C B)
  $$
  in $\mathbb M$, where $j(A)\otimes_{j(C)}j(B)$ is the relative tensor of the
  *underlying objects* over the algebra $j(C)$ — a bar-construction colimit, **not**
  a pushout of algebras: although the $j(A)$ are commutative algebras, we work in
  $\mathbb M$, not in $\CAlg(\mathbb M)$. Requiring this map to be an equivalence is
  the categorical **Künneth** formula. By [TA, Lem. adjunction for $\mathcal C$-linear
  categories; Cor. pointwise tensor product] this holds exactly when
  $\mathbb M=\Mod_{\mathcal C}(\Pr^L(\mathcal B))$ lies in the image of the fully
  faithful embedding $\Mod_{\Gamma(\mathcal C)}(1\Pr)\hookrightarrow\Mod_{\mathcal C}(\Pr^L(\mathcal B))$,
  i.e. when the counit $\Gamma^{\mathcal C}(-)\otimes_{\Gamma(\mathcal C)}\mathcal C\to\id$
  is an equivalence — the collapse onto $\Mod_{\Gamma(\mathcal C)}(1\Pr)$ (see §13,
  and [G, Cor. "$L_{\mathcal D}$ equiv iff Künneth"]). It fails in general, and it is
  the same gap that obstructs $1$-suaveness of $[f]_{\mathcal D}$
  [G, Rmk. Künneth fails]. Base change (3) only asks right-adjointability of the
  pullback squares, which is much weaker.
  
  *(Correcting the earlier draft, per BC's marginal note: this is **not** about $j$
  preserving finite limits. The relative tensor $\otimes_{j(C)}$ is a colimit, so
  Künneth compares a colimit with $j$ of a pullback — an assembly/base-change
  statement — and has nothing to do with $j$ being left exact. The stray
  "finite-limit functor" framing is withdrawn.)*

---

## 11. Standard parametrized constructions, geometrically

Notation. Write $\mathfrak M_{\mathcal C}:=\Gest(\bbM_{\Cc})$ of the $2$-affine Stefanich ring
with $\mathcal O(\mathfrak M_{\mathcal C})_2=\mathbb M_{\mathcal C}=1\Pr_{\mathcal C}$,
and $\Spec(\mathcal B)$ for the $1$-affine Gestalt of $\mathcal B\in\CAlg(1\Pr)$,
so that
$$
\mathcal O(\Spec\mathcal B)_1=\mathcal B,\qquad
\mathcal O(\Spec\mathcal B)_2=\Mod_{\mathcal B}(1\Pr)=:\mathbb M_\Omega .
$$
Because $\Omega_{\mathcal B}$ is initial in $\CAlg(\Pr^L\mathcal B)$ (see below),
every $\mathbb M_{\mathcal C}$ receives a canonical map $\mathbb M_\Omega\to\mathbb M_{\mathcal C}$,
i.e. $\mathfrak M_{\mathcal C}$ is canonically a Gestalt **over** $\Spec(\mathcal B)$.
The organizing principle, justified schematically in §12, is that
$$
\mathcal C\longmapsto(\mathfrak M_{\mathcal C}\to\Spec\mathcal B)
\qquad\text{is a fully faithful, finite-product-preserving embedding}\qquad
\CAlg(\Pr^L\mathcal B)\hookrightarrow\Gest_{/\Spec\mathcal B}.
$$
Each standard construction is then a geometric operation over $\Spec(\mathcal B)$.

**The unit $\Omega_{\mathcal B}$ (initial in $\CAlg(\Pr^L\mathcal B)$).** It goes to
the terminal object of $\Gest_{/\Spec\mathcal B}$, namely $\Spec(\mathcal B)$
itself:
$$
\mathbb M_{\Omega_{\mathcal B}}=\Mod_{\mathcal B}(1\Pr)=\mathbb M_\Omega,
\qquad j(A)=\mathcal B_{/A}\ (\text{free }\mathcal B\text{-module}).
$$
The $\mathcal B_{/A}$ are self-dual atomic and generate $\Mod_{\mathcal B}(1\Pr)$,
so (1)–(3) of §10 hold. The associated transmutation is the **étale-site
inclusion**
$$
[-]_{\Omega}\colon\mathcal B\to\Gest_{/\Spec\mathcal B},\qquad
B\mapsto\Spec(\mathcal B_{/B}),
$$
sending $B$ to the open/étale Gestalt of its slice; this realizes $\mathcal B$ as
the small étale site of $\Spec(\mathcal B)$.

**Tensor products in $\Pr^L(\mathcal B)$ (= coproducts in $\CAlg(\Pr^L\mathcal B)$).**
Coproduct of algebras $\mapsto$ fiber product of Gestalten over the base:
$$
\mathfrak M_{\mathcal C\otimes\mathcal C'}=\mathfrak M_{\mathcal C}\times_{\Spec\mathcal B}\mathfrak M_{\mathcal C'},
\qquad
\mathbb M_{\mathcal C\otimes\mathcal C'}=\mathbb M_{\mathcal C}\otimes_{\mathbb M_\Omega}\mathbb M_{\mathcal C'}
\ (\text{relative tensor in }2\Pr).
$$
Thus the embedding $\mathcal C\mapsto\mathfrak M_{\mathcal C}$ is symmetric monoidal
from $(\Pr^L(\mathcal B),\otimes)$ to $(\Gest_{/\Spec\mathcal B},\times)$, with unit
$\Omega_{\mathcal B}\mapsto\Spec(\mathcal B)$ as above.

**Constant $\mathcal B$-categories $\Gamma^*\mathcal V$.** These are the families
geometrically constant over the base — pulled back from a point:
$$
\mathfrak M_{\Gamma^*\mathcal V}=\Spec(\mathcal V)\times\Spec(\mathcal B),
\qquad
\mathbb M=\Mod_{\mathcal V}(\mathbb M_\Omega)=\Mod_{\mathcal V\otimes\mathcal B}(1\Pr).
$$
(For $\mathcal V=\mathrm{Sp}$, $\mathcal B=\mathrm{Spc}$: $\Pr^L_{\mathrm{st}}$,
recovering the running example.)

**Base change along a geometric morphism $g\colon\mathcal B\to\mathcal A$.** The
functor $g^*\colon\mathcal A\to\mathcal B$ lies in $\CAlg(1\Pr)$ and induces
$\Spec(g^*)\colon\Spec(\mathcal B)\to\Spec(\mathcal A)$. Then [TA, Ex. base change]
becomes:
- $g_*$ (restrict $\mathcal B$-cats to $\mathcal A$-cats) $=$ **post-composition**:
  $\mathfrak M_{g_*\mathcal C}$ is $\mathfrak M_{\mathcal C}$ regarded over
  $\Spec(\mathcal A)$ via $\mathfrak M_{\mathcal C}\to\Spec\mathcal B\xrightarrow{\Spec g^*}\Spec\mathcal A$;
- $g^*$ (its left adjoint) $=$ **base change**:
  $\mathfrak M_{g^*\mathcal D}=\mathfrak M_{\mathcal D}\times_{\Spec\mathcal A}\Spec\mathcal B$.

The constant case is $g=(\mathcal B\to\mathrm{Spc})$ the terminal geometric
morphism, recovering the previous item.

**Passing to a slice topos $\mathcal B_{/B}$.** This is base change along the
*étale* map $\Spec(\mathcal B_{/B})\to\Spec(\mathcal B)$ (the previous item for the
étale geometric morphism $\pi_B$):
$$
\mathfrak M_{\pi_B^*\mathcal C}=\mathfrak M_{\mathcal C}\times_{\Spec\mathcal B}\Spec(\mathcal B_{/B})
\;=\;[B]_{\mathcal C}\in\Gest_{/\mathfrak M_{\mathcal C}},
$$
the transmuted Gestalt of $B$. On $2$-categories,
$\mathbb M_{\mathcal C,B}=\Mod_{j(B)}(\mathbb M_{\mathcal C})$ (modules over the
algebra $[B]=j(B)$): the representable $(A\xrightarrow{f}B)$ goes to $[A]$ with the
$[B]$-action through $f^*\colon[B]\to[A]$, and one reads off
$\Hom([A],[A'])=\mathcal C(A\times_B A')$ — the relative kernel category. Slicing
the topos $=$ slicing the Gestalt; this is the relativization that lets the whole
of [TA] §3 (relative twisted norm maps) run over $\mathcal B_{/B}$.

**Parametrized functor categories.** $\mathbb M_{\mathcal C}\in\CAlg(2\Pr)$ is
closed, and $\underline\Fun_{\mathcal C}(\mathcal D,\mathcal E)$ is the internal hom
$\underline\Hom_{\mathbb M}(\mathbb D,\mathbb E)$. For representables, self-duality
of $[A]$ (condition (2)) gives
$$
\underline\Fun_{\mathcal C}(\mathcal C^A,\mathcal C^{A'})
=\underline\Hom_{\mathbb M}([A],[A'])
=[A]^\vee\otimes[A']=[A]\otimes[A']=[A\times A']=\mathcal C^{A\times A'},
$$
i.e. [TA, Thm. classification] is "internal hom of self-dual generators", with
$\Fun_{\mathcal C}(\mathcal C^A,\mathcal C^{A'})=\Gamma(\mathcal C^{A\times A'})=\mathcal C(A\times A')$
on underlying categories. (Elaborated in §12, Q3.)

## 12. Three questions

**Q1. A native Gestalt encoding of $j$.** Yes: it is the **transmutation**. Viewing
$\mathbb M=\mathbb M_{\mathcal C}$ as a presentable symmetric monoidal *category*,
$j\colon\mathcal B\to\mathbb M$ is a map in $\CAlg(1\Pr)$ landing in self-dual
atomics; since $\mathbb M=\mathcal O(\mathfrak M_{\mathcal C})_2$ and each
$j(A)=[A]\in\CAlg(\mathbb M)$, the datum of $j$ is the family of relative affine
Gestalten $A\mapsto\Spec_{\mathfrak M_{\mathcal C}}([A])=\Mod_{[A]}(\mathbb M)$ over
$\mathfrak M_{\mathcal C}$ — exactly the finite-limit-preserving functor
$$
[-]_{\mathcal C}\colon\mathcal B\to\Gest_{/\mathfrak M_{\mathcal C}},\qquad
A\mapsto[A]_{\mathcal C},
$$
of [G, Transmutation Thm], landing in the $1$-étale $\&$ $1$-proper Gestalten over
$\mathfrak M_{\mathcal C}$. So $j$ needs no $2$-categorical formulation: it is a
functor of $1$-categories into $\Gest$. This closes the loop with Part I — the
$j$ of §10 *is* the transmutation of §1.

**Q2. "Gestalten under $\mathcal B$" receiving $\Pr^L(\mathcal B)$.**

> **Correction (supersedes an earlier draft of this answer).** The earlier answer
> asserted a fully faithful embedding
> $\Pr^L(\mathcal B)\hookrightarrow\Mod_{\mathbb M_\Omega}(2\Pr)=\Mod_{\Mod_{\mathcal B}(1\Pr)}(2\Pr)$.
> **This is false — it is off by a categorical level.** $\Pr^L(\mathcal B)$ and
> $\Mod_{\mathcal B}(1\Pr)$ are the *same* level: both are presentable $2$-categories,
> objects of $2\Pr$. But $\Mod_{\Mod_{\mathcal B}(1\Pr)}(2\Pr)$ is a presentable
> $3$-category (object of $3\Pr$), whose *objects* are presentable $2$-categories.
> An embedding would categorify every sheaf-of-$1$-categories into a $2$-category.
> Decisive check at $\mathcal B=\mathrm{Spc}$: the claim reduces to
> $\Pr^L=1\Pr\hookrightarrow\Mod_{1\Pr}(2\Pr)=2\Pr$, which fails on unit
> endomorphisms — $\mathrm{End}_{\Pr^L}(\mathrm{Spc})\simeq\mathrm{Spc}$ but
> $\mathrm{End}_{2\Pr}(1\Pr)\simeq1\Pr$.

The correct statement is at the **same level**, and it is the reverse inclusion —
**Martini–Wolf** [TA, Prop. embedding $\mathcal B$-modules; martiniwolf2022presentable §2.6.3]:
$$
\mathrm{Loc}:=-\otimes_{\mathcal B}\Omega_{\mathcal B}\ \colon\ \Mod_{\mathcal B}(1\Pr)\ \lhook\joinrel\longrightarrow\ \Pr^L(\mathcal B),
$$
**fully faithful, symmetric monoidal, and a left adjoint** — so $\Mod_{\mathcal B}(1\Pr)$
is a *coreflective full sub-$2$-category* of $\Pr^L(\mathcal B)$, with right adjoint
$\Gamma^{\mathrm{lin}}$. Explicitly:
$$
\mathrm{Loc}(\mathcal M)\colon B\mapsto\mathcal M\otimes_{\mathcal B}\mathcal B_{/B},
\qquad
\Gamma^{\mathrm{lin}}(\mathcal D)=\mathcal D(1)\ \text{with its }\mathcal B\text{-module structure}.
$$
The essential image is the *induced / affine* $\mathcal B$-categories
$\mathcal D\simeq\underline{\Gamma^{\mathrm{lin}}(\mathcal D)}$ (the constant ones of §11
are the sub-case $\mathcal M=\mathcal B\otimes\mathcal V$). **$\mathrm{Loc}$ is an
equivalence iff $\mathcal B$ is $1$-affine** in the sense of Gaitsgory (see §13 for
the corrected dictionary); this fails in general, and the genuinely parametrized
examples (e.g. $\underline{\mathrm{Sp}}^G$ over $\mathrm{Spc}^G$, which is *not* a
$\mathcal B$-module) live precisely in the non-affine gap.

So "the QCoh of the affine Gestalt $\Spec\mathcal B$ is a coreflective full
subcategory of the sheaves-of-categories $\Pr^L(\mathcal B)$", and **parametrized
category theory is the failure of $\mathrm{Loc}$ to be essentially surjective** —
not an embedding of $\Pr^L(\mathcal B)$ into a higher module $2$-category.

**Q3. Recovering $\Fun_{\mathcal C}(\mathcal C^A,\mathcal C^B)\simeq\mathcal C^{A\times B}$.**
Yes, and it becomes a one-liner inside the embedding of Q2. Under
$\Pr^L(\mathcal B)\hookrightarrow\Mod_{\mathbb M_\Omega}(2\Pr)$ the object
$\mathcal C^A=[A]$ is the free $\mathbb M_{\mathcal C}$-module on the self-dual
atomic $j(A)$. The internal hom in the closed $2$-category
$\Mod_{\mathcal C}(\Pr^L\mathcal B)=\mathbb M_{\mathcal C}$ between two such is, by
self-duality,
$$
\underline\Hom_{\mathbb M}([A],[B])=[A]^\vee\otimes_{\mathbb M}[B]=[A]\otimes[B]=[A\times B]=\mathcal C^{A\times B},
$$
and applying $\Gamma=\Hom_{\mathbb M}(\unit,-)$ gives
$\Fun_{\mathcal C}(\mathcal C^A,\mathcal C^B)=\mathcal C(A\times B)$. Thus the entire
classification of [TA] §2 reduces to the single structural input "the
representables $\mathcal C^A$ are self-dual, with $\mathcal C^A\otimes_{\mathcal C}\mathcal C^B=\mathcal C^{A\times B}$"
— exactly conditions (1)–(2) of §10. The explicit computation carried out by hand
in [TA] §2 (via $\Delta_!\unit_A$ and the composition product) is precisely the
*proof* of this self-duality; in the Gestalten framework it is instead a *defining
condition* on the pair $(\mathbb M,j)$, holding because $\mathcal B$-groupoids
become self-dual objects after transmutation (self-duality of objects of
$\Span(\mathcal B)$, §2 of Part I).

## 13. Sheaves of categories vs. modules: the M–W embedding, and where Künneth lives

> **Correction (this section replaces an earlier draft).** An earlier version claimed
> a "Martini–Wolf identification $\Pr^L(\mathcal B)\simeq\Mod_{\mathcal B}(1\Pr)$" and
> built a "relative $2$-affine geometry over $\Spec\mathcal B$" on top of it. **That
> identification is false**, and everything resting on it is withdrawn. The correct
> statement — the one Part II actually turns on — is a fully faithful *embedding*, not
> an equivalence.

**The correct Martini–Wolf statement** [TA, Prop. embedding $\mathcal B$-modules into
presentable $\mathcal B$-categories; martiniwolf2022presentable §2.6.3] is a **fully
faithful, symmetric monoidal** functor
$$
-\otimes_{\mathcal B}\Omega_{\mathcal B}\ \colon\ \Mod_{\mathcal B}(1\Pr)\ \lhook\joinrel\longrightarrow\ \Pr^L(\mathcal B),
\qquad\text{right adjoint }\ \Gamma^{\mathrm{lin}},
$$
whose right adjoint has underlying functor the global sections
$\Gamma\colon\Pr^L(\mathcal B)\to1\Pr$. The inclusion is *itself a left adjoint*, so
$\Mod_{\mathcal B}(1\Pr)$ is a **coreflective** subcategory of $\Pr^L(\mathcal B)$, and
a *proper* one in general: $\Pr^L(\mathcal B)$ is strictly bigger. A $\mathcal B$-module
$\Dd$ becomes the presentable $\mathcal B$-category $B\mapsto\Dd\otimes_{\mathcal B}\mathcal B_{/B}$;
these are the $\mathcal B$-categories obtained by tensoring the universe with a fixed
category, and most presentable $\mathcal B$-categories are not of this form.

Read geometrically: $\Pr^L(\mathcal B)$ is the "sheaves of categories" on $\mathcal B$,
and $\Mod_{\mathcal B}(1\Pr)$ is its "affine / geometrically constant" part.

**The $\mathcal C$-linear version is the honest statement of Künneth.** For any
presentably monoidal $\mathcal C\in\CAlg(\Pr^L(\mathcal B))$ the same mechanism gives
[TA, Lem. adjunction for $\mathcal C$-linear categories] a fully faithful symmetric
monoidal embedding
$$
-\otimes_{\Gamma(\mathcal C)}\mathcal C\ \colon\ \Mod_{\Gamma(\mathcal C)}(1\Pr)\ \lhook\joinrel\longrightarrow\ \Mod_{\mathcal C}(\Pr^L(\mathcal B)),
\qquad\text{right adjoint }\ \Gamma^{\mathcal C},
$$
with $\Gamma^{\mathcal C}$ colimit-preserving and satisfying the projection formula.
Its essential image is characterized by the counit
$\Gamma^{\mathcal C}(\Dd)\otimes_{\Gamma(\mathcal C)}\mathcal C\to\Dd$ being an
equivalence (the essential image of any fully faithful left adjoint), and every such
$\Dd$ — one "extended from a global $\Gamma(\mathcal C)$-module" — satisfies the
**pointwise/Künneth formula**
$$
\Dd(A)\otimes_{\mathcal C(A)}\Ee(A)\ \xrightarrow{\ \sim\ }\ (\Dd\otimes_{\mathcal C}\Ee)(A)
\qquad(\Ee\text{ arbitrary})
$$
[TA, Cor. pointwise tensor product]. This coreflective image is the precise, correct
home for the §10.3 remark.

**Consequences for Part II.**
- The ambient for parametrized category theory is $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$
  (the $\mathcal C$-linear sheaves of categories) — **not** $\Mod_{\Gamma(\mathcal C)}(1\Pr)$.
  Twisted ambidexterity, Costenoble–Waner duality, and the classification of §12 live
  here, and do **not** need Künneth: they concern the self-dual generators
  $\mathcal C^A\simeq\mathcal C[A]$ [TA, Cor. free $\mathcal C$-linear category is
  dualizable], which exist regardless.
- The Künneth locus $\Mod_{\Gamma(\mathcal C)}(1\Pr)$ is the coreflective
  "geometrically constant" part; the *gap* between it and the full ambient is the
  genuinely-parametrized information — governed by the same Künneth failure that §8
  tied to the height-$\ge1$ content invisible to [TA] and to the obstruction to
  $1$-suaveness of $[f]_{\mathcal D}$.

**The Gaitsgory dictionary, corrected.** (Warning on the word "affine": $\Spec\mathcal B$
is *affine as a $2$-scheme* by construction — it is the $\Spec$ of the $2$-ring
$\mathcal B$ — but that is a different notion from the sheaves-of-categories
"affineness" à la Gaitsgory; the two came apart in the withdrawn draft precisely
because I conflated them.) In the notes' Stefanich packaging
$\mathbb M_\Omega:=\mathcal O(\Spec\mathcal B)_2=\Mod_{\mathcal B}(1\Pr)$ is the
$\mathrm{QCoh}$ of the affine $2$-scheme $\Spec\mathcal B$, and $\Pr^L(\mathcal B)$ is
the sheaves-of-categories side. The M–W embedding is the Gaitsgory-type localization
$$
\mathrm{Loc}=-\otimes_{\mathcal B}\Omega_{\mathcal B}\colon\ \mathrm{QCoh}(\Spec\mathcal B)=\Mod_{\mathcal B}(1\Pr)\ \hookrightarrow\ \Pr^L(\mathcal B)=\mathrm{ShvCat}(\Spec\mathcal B),
$$
with $\Gamma^{\mathrm{lin}}$ the global-sections right adjoint. So **$\Spec\mathcal B$
satisfies the "$\mathrm{Loc}$ is fully faithful" half of Gaitsgory $1$-affineness
unconditionally (that is the M–W theorem), but its $\mathrm{Loc}$ is in general NOT
essentially surjective** — not every sheaf of categories is a module, so
$\mathrm{QCoh}\subsetneq\mathrm{ShvCat}$. The withdrawn draft asserted the opposite.
The substance of parametrized category theory is precisely this failure of essential
surjectivity.

| Gaitsgory (algebraic geometry) | parametrized category theory ([TA]) |
|---|---|
| $\mathrm{QCoh}(X)$ — the **ring**, a $1$-category | $\mathcal B\in\CAlg(1\Pr)$ |
| $\Mod_{\mathrm{QCoh}(X)}(\text{2-cat})$ | $\Mod_{\mathcal B}(1\Pr)=\mathbb M_\Omega$ |
| $\mathrm{ShvCat}(X)$ | $\Pr^L(\mathcal B)$ |
| $\mathrm{Loc}\colon\Mod_{\mathrm{QCoh}(X)}\to\mathrm{ShvCat}(X)$ | $-\otimes_{\mathcal B}\Omega_{\mathcal B}$ (ff, coreflective, M–W) |
| $\Gamma\colon\mathrm{ShvCat}(X)\to\Mod_{\mathrm{QCoh}(X)}$ | $\Gamma^{\mathrm{lin}}$ |
| $X$ is $1$-affine ($\mathrm{Loc}$ an equivalence) | $\Mod_{\mathcal B}(1\Pr)\xrightarrow{\sim}\Pr^L(\mathcal B)$ — **fails in general** |
| $\mathcal C$-linear refinement | $\Mod_{\Gamma\mathcal C}(1\Pr)\hookrightarrow\Mod_{\mathcal C}(\Pr^L\mathcal B)$ |
| essential image of $\mathrm{Loc}$ | Künneth locus [TA, Cor. pointwise tensor product] |

> **Level warning.** $\mathrm{QCoh}(X)$ is the ring $\mathcal B$ itself (level $1$);
> $\Mod_{\mathcal B}(1\Pr)$ is already $\Mod_{\mathrm{QCoh}(X)}$, the **domain** of
> $\mathrm{Loc}$, not something one takes modules over again. Both $\Mod_{\mathcal B}(1\Pr)$
> and $\Pr^L(\mathcal B)$ are presentable $2$-categories (objects of $2\Pr$);
> $\mathrm{Loc}$ compares them *at the same level*. Forming
> $\Mod_{\Mod_{\mathcal B}(1\Pr)}(2\Pr)$ (as the withdrawn §12 Q2 did) overshoots by
> one categorical level — see the correction in §12 Q2.

**Bearing on open end 1.** Since $\Pr^L(\mathcal B)\neq\Mod_{\mathcal B}(1\Pr)$, the two
candidate ambients cannot be identified by any "both are modules over
$\mathrm{QCoh}(\Spec\mathcal B)$" shortcut — that was the withdrawn error. The honest
question stands: does the kernel $2$-category
$\mathbb K_{\mathcal D}=\Mod_{\mathcal D}(\Fun(\Span\mathcal B,1\Pr))$ agree with the
Martini–Wolf ambient $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$? Both contain the self-dual
$[A]=\mathcal C^A$ with $\Hom([A],[B])=\mathcal C(A\times B)$, so it is a genuine
comparison of two cocompletions of the same kernel category $K_{\mathcal D}$, with no
affineness shortcut available.

> **A diagnostic — and a bug in §11's notation.** The unit case $\mathcal C=\Omega_{\mathcal B}$
> exposes the whole issue. §11 writes $\mathbb M_{\mathcal C}=1\Pr_{\mathcal C}$ and
> sets $\mathbb M_{\Omega_{\mathcal B}}=\Mod_{\mathcal B}(1\Pr)=\mathbb M_\Omega$. But
> the Martini–Wolf ambient for the unit is
> $1\Pr_{\Omega_{\mathcal B}}=\Mod_{\Omega_{\mathcal B}}(\Pr^L(\mathcal B))=\Pr^L(\mathcal B)$,
> which is **strictly bigger** than $\Mod_{\mathcal B}(1\Pr)$. So §11's identification
> $\mathbb M_{\Omega_{\mathcal B}}=\Mod_{\mathcal B}(1\Pr)$ is exactly the false
> equation in disguise. There are two ways to read the notes, and they force a choice:
> - **"$\mathbb M_{\mathcal C}$ = Stefanich $\mathrm{QCoh}$ / kernel category":** then
>   $\mathbb M_\Omega=\Mod_{\mathcal B}(1\Pr)$ is right, but then in general
>   $\mathbb M_{\mathcal C}=\mathbb K_{\mathcal D}\neq\Mod_{\mathcal C}(\Pr^L(\mathcal B))$
>   — open end 1 has a *negative* answer, the two ambients differing by exactly the
>   Künneth ($\mathrm{QCoh}$ vs. $\mathrm{ShvCat}$) gap.
> - **"$\mathbb M_{\mathcal C}$ = M–W ambient $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$":**
>   then $\mathbb M_{\Omega_{\mathcal B}}=\Pr^L(\mathcal B)$, and §11 should read
>   $\mathcal O(\Spec\mathcal B)_2=\Pr^L(\mathcal B)$ (ShvCat), **not**
>   $\Mod_{\mathcal B}(1\Pr)$ (QCoh).
>
> Either way, §11's "$\mathbb M_{\Omega_{\mathcal B}}=\Mod_{\mathcal B}(1\Pr)$" needs
> correcting, and the QCoh/ShvCat distinction of §13 has to be threaded through §§10–12
> consistently. This is the concrete form of open end 1.

---

## 14. The topos as the small étale site of the Gestalt

Q1 recognised $j$ as the transmutation
$[-]_{\mathcal C}\colon\mathcal B\to\Gest_{/\mathfrak M_{\mathcal C}}$, landing in the
$1$-étale-$\&$-$1$-proper (finite-étale-like) Gestalten over $\mathfrak M_{\mathcal C}$.
Read as *recovery* rather than construction: the topos $\mathcal B$ sits inside
$\Gest_{/\mathfrak M_{\mathcal C}}$ as a full subcategory — the **small étale site**
of $\mathfrak M_{\mathcal C}$ — and the finite-limit-preservation of the transmutation
(Q1) means this subcategory carries $\mathcal B$'s topos structure intrinsically, not
as extra data.

Consequently the inverse of $\mathcal C\mapsto\mathfrak M_{\mathcal C}$ is fully
explicit from the single arrow $\mathfrak M_{\mathcal C}\to\Spec\mathcal B$:
- **recover $\mathcal B$** as the small étale site of $\Spec\mathcal B$ (§11) —
  equivalently, the full subcategory of transmuted/$1$-étale-proper objects of
  $\Gest_{/\mathfrak M_{\mathcal C}}$;
- **recover $\mathcal C$** as $\Hom_{\mathbb M}(j(-),\unit)$ (§10.2).

This upgrades §10.2 from "recover $\mathcal C$ from $(\mathbb M,j)$" to "recover the
entire datum $(\mathcal B,\mathcal C)$ from $\mathfrak M_{\mathcal C}\to\Spec\mathcal B$":
the base carries the site, the total Gestalt carries the coefficients.

**Intrinsic essential image (open end 2).** The characterization is the recognition
principle §10.2 itself — conditions (1)–(3): $j$ symmetric monoidal cocontinuous, the
$j(A)$ self-dual atomic and generating $\mathbb M$ under colimits and $1\Pr$-tensoring,
and base change. **No affineness/Künneth clause enters** (cf. §13: the ambient is the
full sheaf-of-categories $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$, and the self-dual
generators exist without Künneth). What §14 adds is only that the indexing datum $j$
is not extra structure: it is the small-étale-site inclusion recovered from the arrow
$\mathfrak M_{\mathcal C}\to\Spec\mathcal B$, matching the §10.1 dictum that the honest
invariant is the pair (equivalently that arrow), not $\mathbb M$ alone. So the image
is the $\mathbb M$ that arise as the $1\Pr$-enriched cocompletion of their own
transmuted étale points $[A]=\mathcal C^A$.

---

## 15. One $\Spec$ across heights

> **Correction (this section conflates two different geometric objects).** As
> originally written §15 claims that the *affine* $\Spec R$ is "generally not
> $n$-affine", so that $\mathrm{QCoh}\subsetneq\mathrm{ShvCat}$ there. **That is
> backwards.** By Gaitsgory's theorem, *affine* objects **are** $1$-affine:
> $\mathrm{Loc}\colon\Mod_{\mathrm{QCoh}(\Spec R)}\xrightarrow{\ \sim\ }\mathrm{ShvCat}(\Spec R)$
> is an *equivalence* for affine $\Spec R$. The gap $\mathrm{QCoh}\subsetneq\mathrm{ShvCat}$
> is a feature of *non-affine* objects.
>
> The relevant non-affine object is **not** the affine Gestalt $\Spec\mathcal B$
> (which is affine, hence $1$-affine, hence uninteresting for this purpose) but the
> **space $X$ underlying the topos** $\mathcal B$ — the one with
> $\mathrm{QCoh}(X)=\mathcal B$ (sheaves of anima), $\Mod_{\mathrm{QCoh}(X)}=\Mod_{\mathcal B}(1\Pr)$,
> $\mathrm{ShvCat}(X)=\Pr^L(\mathcal B)$, and Martini–Wolf $=\mathrm{Loc}$. Parametrized
> category theory is $\mathrm{ShvCat}(X)$; its $1$-affineness question is whether
> $\Mod_{\mathcal B}(1\Pr)\to\Pr^L(\mathcal B)$ is an equivalence (§12 Q2, §13).
> This is a *different rung* from "$\Spec$ of the $2$-ring $\mathcal B$": the affine
> Gestalt $\Spec\mathcal B$ has $\mathrm{QCoh}=\Mod_{\mathcal B}(1\Pr)$ and its ShvCat
> is the level-$3$ $\Mod_{\Mod_{\mathcal B}(1\Pr)}(2\Pr)$, an equivalence by
> affineness — not $\Pr^L(\mathcal B)$. The height-ladder below mixes these two, and
> should be read with that caveat; the honest "one $\Spec$" statement compares, at
> each height, the underlying *space* (not the affine scheme) with its sheaves of
> categories.

Open end 3 asked for the height-$1$ shadow. Part II is one rung of a Stefanich ladder
indexed by categorical height $n$ (set $0\Pr:=\mathrm{Ani}$, $1\Pr:=\Pr^L$, …). The
ladder is offered as an *organizing heuristic*, not a theorem — and its point, given
§13, is precisely that "$\mathrm{QCoh}$" and "sheaves of categories" come apart
(**for non-affine objects; see the correction above**).

- An **$n$-ring** is $R\in\CAlg((n{-}1)\Pr)$; its **affine $n$-scheme** $\Spec(R)$
  has $\mathrm{QCoh}(\Spec R):=\Mod_R((n{-}1)\Pr)\in n\Pr$. Above it sit the *sheaves
  of categories* $\mathrm{ShvCat}(\Spec R)$, into which $\mathrm{QCoh}$ embeds by
  $\mathrm{Loc}$ but which is generally strictly larger — $\Spec R$ is generally not
  "$n$-affine" in the sheaf-of-categories sense.
- $n=1$: $R\in\CAlg(\mathrm{Ani})$ an $\mathbb E_\infty$-ring,
  $\mathrm{QCoh}(\Spec R)=\Mod_R$ — ordinary (derived) algebraic geometry; the
  parametrized analogue is a sheaf of anima on a site.
- $n=2$: $\mathcal B\in\CAlg(1\Pr)$; for $\mathcal B$ a topos, the present setting.
  Here **$\mathrm{ShvCat}(\Spec\mathcal B)=\Pr^L(\mathcal B)$** is the honest home of
  parametrized category theory, and $\mathrm{QCoh}(\Spec\mathcal B)=\Mod_{\mathcal B}(1\Pr)$
  is its proper coreflective "affine" subcategory (§13). Künneth $=$ landing in
  $\mathrm{QCoh}$.
- $n\ge3$: the iterated kernel construction [G, Constr. iterated categories of
  kernels] plays the role of $\Spec$; the higher Stefanich layers of §8 live here.

So "$\mathcal C\rightsquigarrow\mathfrak M_{\mathcal C}$" is the $n=2$ rung, and
"topos $\rightsquigarrow$ Gestalt" is the height-$(1\to2)$ categorification of
$\mathrm{CRing}^{op}\hookrightarrow\mathrm{Sch}$. Height-independent phenomena:
- self-duality of the representables $[A]$ $=$ self-duality of $\Span$-objects;
- Künneth $=$ landing in the image of $\mathrm{Loc}$ (the $\mathrm{QCoh}$ locus);
- transmutation $=$ the small-étale-site functor into $\Gest_{/\Spec R}$.

The one genuinely height-$2$ feature is that the $2$-ring $\mathcal B$ is a **topos**
— a left-exact localization of presheaves, not an arbitrary object of
$\CAlg(1\Pr)$. That is what forces *every* map to be $!$-able (§1) and collapses the
$!/*$ distinction; a general $2$-ring gives a six-functor formalism with a *proper*
class $E$ of shriekable maps, i.e. the genuinely more general Gestalten of [G, §8].

| height $n$ | $n$-ring | $\mathrm{QCoh}(\Spec R)$ | $\mathrm{ShvCat}(\Spec R)$ | flavour |
|---|---|---|---|---|
| $1$ | $\mathbb E_\infty$-ring $R$ | $\Mod_R$ | $\mathrm{ShvCat}(\Spec R)$ | (derived) algebraic geometry |
| $2$ | topos $\mathcal B$ | $\Mod_{\mathcal B}(1\Pr)$ | $\Pr^L(\mathcal B)$ | parametrized category theory |
| $n$ | $R\in\CAlg((n{-}1)\Pr)$ | $\Mod_R((n{-}1)\Pr)$ | — | iterated kernels [G] |

This is open end 3 made precise: there is one $\Spec$; Part II is its $n=2$ row, and
the distinction $\mathrm{QCoh}\subsetneq\mathrm{ShvCat}$ — invisible if one wrongly
identifies them — is what carries all the parametrized content.

---

## 16. Open ends for Part II

1. **Sufficiency / full faithfulness.** Both the §10 equivalence and the Q2
   embedding rest on the cocompletion being fully faithful with the expected
   essential image; this should be a clean consequence of the enriched-presheaf
   universal property, but wants a careful proof (the same bookkeeping flagged in
   §9.1).
2. **$\Gest_{/\Spec\mathcal B}$ as the right home.** Pin down the essential image of
   $\CAlg(\Pr^L\mathcal B)\hookrightarrow\Gest_{/\Spec\mathcal B}$ intrinsically:
   presumably the $2$-affine Gestalten $\mathfrak M\to\Spec\mathcal B$ that are
   "generated by their étale points over $\Spec\mathcal B$" — a Gestalt-side
   reformulation of conditions (1)–(3).
3. **Height-$1$ shadow.** The whole story has a height-$1$ analogue:
   $\mathcal B$-objects (sheaves of *sets/anima*) vs. the $1$-affine
   $\Spec(\mathcal B)$. The passage parametrized categories $\rightsquigarrow$
   Gestalten is the height-$(1\to2)$ instance of a uniform "$\Spec$" across
   heights; worth stating once at all heights. *(Developed in §15.)*
4. **The M–W embedding, correctly (§13).** The load-bearing fact of Part II is
   *not* an identification $\Pr^L(\mathcal B)\simeq\Mod_{\mathcal B}(1\Pr)$ (false),
   but the fully faithful, symmetric monoidal, coreflective embedding
   $\Mod_{\mathcal B}(1\Pr)\hookrightarrow\Pr^L(\mathcal B)$ of [TA, Prop. embedding
   $\mathcal B$-modules] and its $\mathcal C$-linear refinement
   $\Mod_{\Gamma\mathcal C}(1\Pr)\hookrightarrow\Mod_{\mathcal C}(\Pr^L(\mathcal B))$
   [TA, Lem. adjunction for $\mathcal C$-linear categories], whose image is the
   Künneth locus [TA, Cor. pointwise tensor product]. Open ends to nail down: (i)
   whether the kernel $2$-category $\mathbb K_{\mathcal D}$ agrees with the
   Martini–Wolf ambient $\Mod_{\mathcal C}(\Pr^L(\mathcal B))$ (open end 1, now with
   the false shortcut removed); (ii) an intrinsic Gestalt-side description of when a
   presentable $\mathcal B$-category lies in the coreflective $\mathrm{QCoh}$
   sub­category $\Mod_{\mathcal B}(1\Pr)$ — i.e. a Gestalt-side reading of "$\Spec\mathcal B$
   is not $2$-affine", quantifying the essential-surjectivity failure of $\mathrm{Loc}$.
