# Problem ledger for $\Spec(\PrL_{\mathrm{st}})$

This file tracks the logical status of the claims in
`Thoughts Zariski 3 - spectrum of PrL_st.md`. It is intended to be updated as
the project develops.

## 1. Fixed notation

Set

$$
A=\Oo(\Spec(\mathbb S)),
\qquad
R=i_2(\Sp)\simeq 1\Pr_{\mathbb S}.
$$

The notation $\PrL_{\mathrm{st}}$ is shorthand for this
$\aleph_1$-controlled object. The ambient category of 3-rings is
$\Ring_3(A)=\CAlg(A_3)$.

## 2. Claim ledger

| ID | Claim | Status | Main input or obstruction |
|:--|:--|:--|:--|
| T1 | $R$ is the height shift of $\Sp$ and has the same affine Gestalt | Formal | `sec:Zariski_Height_Variation` |
| T2 | A localization $R\to S$ is an idempotent commutative algebra object of $A_3$ | Formal | `def:Internal_Localization`; $R$ is the unit |
| T3 | Compact localizations and geometric covers present the affine Zariski locale of $R$ | Formal by Lurie's ordinary spectrum construction, since $R$ is represented and compact | `sec:Spectrum_Internal_Higher_Ring`; DAG V, Section 2.2 |
| T3s | The structured spectrum is $(\Shv(\Loc_3^c(R)),\mathcal O_R)$ with $\mathcal O_R(Y_T)(R\to S)\simeq\Hom(T,S)$ | Formal | `prop:Spectrum_Compact_Internal_Ring` |
| T3a | Every object of $\Ring_3(A)$ has a canonical formal Lurie spectrum after the fully faithful inclusion $\iota_3\colon\Ind_{\aleph_1}(K)\hookrightarrow\Ind_\omega(K)$ | Formal | An $\aleph_1$-filtered diagram is filtered |
| T3b | There is a spectrum--global-sections adjunction whose global sections take values intrinsically in $\Ring_3(A)$ | Open | The realization $L_3\colon\Ind_\omega(K)\to\Ind_{\aleph_1}(K)$ is not known to be left exact |
| T4 | A ring-height-$3$ smashing localization of $R$ is induced from an idempotent $E\in\CAlg(A_2)$ | Formal | `def:Smashing_Internal_Localization` |
| T5 | These smashing localizations are exactly the height shifts of ring-height-$2$ localizations $\Sp\to E$ | Formal | Module-endomorphism embedding and T4 |
| T6 | $R$ is rigid | Formal | Rigidity of $\Sp$ and preservation under height shift |
| T7 | If the target $S$ is rigid, then $R\to S$ is smashing and hence inherited | Formal | `prop:Rigid_Localizations_Smashing` |
| T8 | Every localization of $R$ has rigid target | Open | Special case of `quest:Rigid_Closure` |
| T8g | Every countably presented $2$-proper injection into $\Spec(\mathbb S)$ is $1$-proper | Equivalent geometric form of T8 | The unit 3-ring has affine Gestalt $\Spec(\mathbb S)$ |
| T9 | Every $\aleph_1$-compact localization inherited from ring height $2$ comes from an ABCSS principal localization of $\Sp^\omega$ | Open and likely too strong without extra hypotheses | The $\aleph_1$ versus $\omega$ finiteness gap |
| T10 | Geometric covers on the inherited compact subsite agree with chromatic covers | Expected after resolving compactness | Height shift leaves the affine Gestalt unchanged |
| T11 | Points of the full spectrum are prime radical tensor congruences on compact $1$-morphisms | Expected, not defined or proved | Requires a higher Kock--Pitsch reconstruction theorem |
| T12 | Universal additive or localizing motives give genuine ring-height-$3$ localizations | Candidate only | Must verify type, idempotence, multiplicativity, compactness, and non-affineness |
| T13 | Higher ambidexterity modes give genuine ring-height-$3$ localizations | Candidate only | Same checks as T12 |
| T14 | A $1$-etale injection classified by an idempotent coalgebra in $A_2$ defines a ring-height-$3$ localization of $R$ | Formal before compactness | `rem:Open_Level_Shift` and the localization ladder |
| T15 | Complements of finite chromatic localizations automatically give genuinely new ring-height-$3$ localizations | False shortcut | Their complements are formed in stable level $A_1$, are already ring-height-$2$ localizations, and remain inherited after shifting |
| T16 | Compact $1$-etale injections in $A_2$ produce a patch refinement of the chromatic topology | Possible, not yet supported | Requires explicit coalgebras in $A_2$, compactness, and complementary cover relations |
| T17 | For an idempotent target $S$, rigidity is equivalent to internal right-adjointability of the unit $R\to S$ | Formal in the countably presented $2$-affine setting | Shifted `prop:Proper_Rigid`; multiplication is an equivalence |
| T18 | The underlying $2$-functor $R\to S$ has an ordinary right adjoint | Formal | Aoki's adjoint functor theorem for presentable $(\infty,2)$-categories |
| T19 | Internal right-adjointability is equivalent to the ordinary right adjoint preserving the colimits and cutoff data required of morphisms in $(A^{\S})_3$ | Expected translation, to be checked against the precise model of morphisms | The difference between an underlying adjoint and an adjoint internal to $2\Pr^{\aleph_1}$ |
| T20 | Every principal compact higher tensor quotient of $R$ is rigid | Focused open subproblem | Requires a definition of principal tensor congruence and descent of adjunction data |
| T21 | An idempotent coalgebra $C\in A_2$ with $\aleph_1$-compact $\coMod_C(A_2)$ and with $C$ not controlled-atomic inside $\coMod_C(A_2)$ gives a counterexample | Expected exact open-side criterion, subject to T22's model comparison | For $U\dashv(-\otimes C)\dashv G$, rigidity requires $G$ to be strong $A_2$-linear and to preserve colimits and the designated $\aleph_1$-compact objects |
| T22 | A localization target $S$ is rigid if and only if $\unit_S$ is controlled $A_2$-atomic | Formal enriched statement after defining controlled atomicity by internal right-adjointability; compatibility with Stefanich's fixed-cutoff model still needs to be written down | Ordinary enriched atomicity requires colimit preservation and strong enrichment; the fixed $\aleph_1$ model additionally requires preservation of designated compact objects |
| T23 | An enriched reflective localization generated by morphisms between $A_2$-atomic objects is rigid | Formal principal lemma | Local objects are defined by equivalences between enriched Hom functors which preserve colimits, so the inclusion of local objects preserves colimits |
| T24 | $\aleph_1$-compactness of an idempotent algebra $S\in A_3$ forces $\unit_S$ to be controlled $A_2$-atomic | Exact remaining form of rigidity closure, subject to T22 | No general compact-algebra-to-controlled-atomic-unit theorem currently identified |
| T25 | $A_2$-atomic objects of the base module $A_2\simeq1\Pr_{\mathrm{st}}$ are the dualizable stable presentable categories | Formal in the unrestricted enriched model, with cutoff translation required | This identifies atomic generators available in the base; it does not identify atomic objects of an arbitrary target $S$ |
| T26 | Every compact idempotent localization is generated by morphisms between $A_2$-atomic objects | Sufficient higher telescope statement, not yet equivalent to T8 | Compactness in $\CAlg(A_3)$ must be compared with atomic generation of its tensor congruence; arbitrary idempotence does not make the unit a reflective localization |
| T27 | $A_2\simeq1\Pr_{\mathrm{st}}$ is not stable as an ordinary $\infty$-category | Formal | Its mapping animae are cores of stable functor categories; the loop anima at the zero functor is contractible, so every ordinary suspension $0\amalg_C0$ is zero |
| T28 | The ordinary enriched atomicity criterion transfers without change to Stefanich's fixed-$\aleph_1$ higher-presentable model | False shortcut | Morphisms in the fixed-cutoff model must also preserve the designated $\aleph_1$-compact objects; for a general presentably monoidal base the right adjoint must moreover be strong linear |
| T29 | Controlled $A_2$-atomicity, defined by strength plus preservation of colimits and cutoff compact objects, characterizes internal right-adjointability of $A_2\to S$ | Expected exact comparison | Aoki lists “Higher atoms and higher rigidity” as work in preparation; this comparison should be proved directly in the fixed-cardinal module model |
| T30 | In the unrestricted model, $W_C=\coMod_C(A_2)$ is rigid if and only if $C$ is dualizable in $A_2$ | Formal | If $C$ is dualizable, the second right adjoint is $w\mapsto C^\vee\otimes Uw$; conversely, internal right-adjointability makes $-\otimes C=UF$ right-adjointable |
| T31 | Every coalgebra target $W_C$ is automatically $\aleph_1$-compact because it is a retract of $A_2$ | Not justified in the fixed-cutoff model | The retraction lives in $A_3$ only if both the inclusion and coreflector preserve the designated $\aleph_1$-compact objects; `lem:Smashing_Idempotent_Coalgebras` does not currently check this |
| T32 | A non-smashing lower-height localization, such as $p$-completion, gives a non-rigid ring-height-$3$ target after applying $\Mod$ | False | Restriction of scalars creates colimits, and under countable presentation it preserves cutoff compact objects, so the height shift repairs the lower continuity failure |
| T33 | Tensoring $A_2$ with the stabilization or truncation modes gives a nontrivial non-rigid localization | False for the standard modes tested | Stabilization and finite truncation collapse $A_2$ to zero; semiadditivization is already satisfied |
| T34 | A principal $A_2$-linear localization generated by a morphism between $\aleph_1$-compact but non-controlled-atomic objects gives a counterexample | False route | Every $\aleph_1$-compact object of $A_2$ is dualizable, using the compact generators of $A_2$ and Efimov's theorem that dualizable stable categories are closed under colimits of strongly continuous functors |
| T35 | Every $\aleph_1$-compact object of $A_2$ is controlled-atomic | Formal modulo the standard identification of the compact generators of $\Mod_{\Sp}(1\Pr)$ | Free stable compact generators are compactly generated and dualizable; Efimov's colimit theorem and closure under retracts give the result |
| T36 | A compact idempotent algebra of $A_3$ is principal with compact endpoints in $A_2$ | Exact remaining higher telescope statement | A counterexample to rigidity closure must fail this reduction, or use compact-morphism data with noncompact endpoints that cannot be replaced inside the compact core |
| T37 | An exact symmetric monoidal finite-pushout-preserving functor $F\colon C\to T$ and a prime tensor ideal $\mathfrak q\subset T$ define a prime radical tensor congruence $W_{F,\mathfrak q}=\{u\mid\cofib(Fu)\in\mathfrak q\}$ | Formal | The composite $C\to T/\mathfrak q$ detects $W$; $\delta_F(u\mathbin\square v)\simeq\delta_F(u)\otimes\delta_F(v)$ gives primeness and radicality |
| T38 | The universal localizing invariant $\Uloc\colon\Cat_\infty^\perf\to\Mot_\loc$ supplies the defect theory in T37 | Formal | Ramzi--Sosnilo--Winges identify $\Mot_\loc$ with the Dwyer--Kan localization at motivic equivalences, construct a fully faithful cofibration replacement for every exact functor, and show that the needed pushouts are preserved |
| T39 | Prime tensor ideals in an essentially small tensor-stable core of $\Mot_\loc$ give prime radical tensor congruences on the corresponding Morita core of stable categories | Formal from T37 and T38 | This is a congruence theorem, not an admissibility theorem |
| T40 | The Morita core in T39 is the compact $1$-morphism core used by the fixed-$\aleph_1$ Gestalt | Open comparison | Ind-completion identifies ordinary compactly generated presentable stable categories and compact-preserving functors with $\Cat_\infty^\perf$, but the exact $\aleph_1$ core and its higher morphisms must be compared |
| T41 | Every motivic prime congruence in T39 is represented by one $\aleph_1$-compact idempotent commutative algebra of $A_3$ | Incorrect target | A prime is a filter of compact opens and need not itself be compactly presented; the correct target is T62 |
| T42 | The universal localizing invariant is compatible with the $\aleph_1$ cutoff | Formal at the level of universal properties | Ramzi--Sosnilo--Winges prove universality among $\aleph_1$-finitary localizing invariants; this does not settle T40, T62, or T64 |
| T43 | Pullback along the categorified Chern character gives primes $\mathfrak q^{\THH}_{p,n}$ of saturated spectral motives and a prime $\ker(HH_k)$ of saturated $k$-linear motives | Formal | Hoyois--Scherotzke--Sibilla construct exact symmetric monoidal functors to $S^1$-equivariant perfect objects; inverse images of chromatic primes, and of the zero prime in $\Perf(k)$, are prime |
| T43s | The ordinary chromatic Balmer spectrum is a retract of the Balmer spectrum of saturated spectral motives | Formal | Finite spectra act on the motivic unit via $s\colon\Sp^\omega\to\Mot^\sat$, and $\THH\circ s\simeq\id$; hence $s^*\circ\THH^*=\id$ on Balmer spectra |
| T44 | The Hochschild prime can contain genuinely categorical information | Formal in the field-linear saturated-motive setting, but not yet a statement about the higher Zariski spectrum | A quasi-phantom $Q$ has $HH_k(Q)=0$ and finite nonzero $K_0(Q)$, so its motive is nonzero; this neither distinguishes the spectral primes from inherited congruences nor proves admissibility |
| T44s | A motivic fiber over a lower prime can contain several points | Formal in a known additive-motive example | Dell'Ambrogio--Tabuada exhibit distinct primes $\ker(\overline{HH})$ and $\ker(\overline{HP})$ in $\operator{ECore}^a_k$, both lying over $(0)\in\Spec(\mathbb Z)$ for a characteristic-zero field $k$ |
| T45 | The monogenic subcategory of $\Mot_\loc$ introduces $K(\mathbb S)$-linear directions beyond the sphere | Formal as a source of candidates | The unit corepresents $K$-theory, $\End(\mathbb 1)\simeq K(\mathbb S)$, and $\Mod_{K(\mathbb S)}$ embeds fully faithfully in $\Mot_\loc$; its Balmer spectrum is not computed here |
| T46 | Mazel-Gee--Stern's $\Mot_{2,1}$ has the categorical height needed for a possible ring-height-$3$ residue construction | Formal in their provisional stable $2$-category model | Their motive functor preserves compact objects and their Theorems B and C corepresent $(2,1)$-ary and secondary $K$-theory |
| T47 | $\mathcal L_{2,1}$ is the universal $(2,1)$-additive invariant and defines an admissible idempotent commutative algebra in Stefanich's $A_3$ | Open, with the first clause explicitly unproved in Mazel-Gee--Stern | The free $2$-categorical cocompletion theorem, monoidal refinement, idempotence, model comparison, and cutoff compatibility are missing |
| T48 | Higher prime congruences are classified by higher formal group laws | Unsupported | Formal-group height organizes chromatic realization functors; no Quillen-type theorem or accepted moduli theory of higher formal groups classifying these congruences is known |
| T49 | Redshift forces a categorical detector to raise chromatic height | False as a general principle | Positive redshift examples exist, but chromatic noshift gives rigid $T(n)$-local categories whose $K$-theory vanishes $T(n+1)$-locally |
| T50 | Brauer or Azumaya twists create additional Balmer points | False as stated | An invertible object belongs to no proper prime tensor ideal and has full support; twists may instead appear in Picard data, residue objects, descent, or the structure sheaf |
| T51 | The chromatic kernel of algebraic or secondary $K$-theory is automatically prime | False shortcut | These invariants are naturally lax symmetric monoidal; without a strong Künneth formula, vanishing on a tensor product does not force vanishing on a factor |
| T52 | Inverting one controlled $1$-morphism can be constructed by the pushout $R[u^{-1}]=R\amalg_{\operator{Sym}(\mathbb A)}\operator{Sym}(\mathbb E)$ from a walking arrow to a walking equivalence | Formal universal-property argument, conditional on the fixed-cutoff free objects | Maps from the pushout classify inverse data for the image of $u$; the mapping anima is empty or contractible |
| T53 | The walking-inverse construction in T52 is an idempotent commutative $R$-algebra | Formal from T52 | Subterminal objects in $\CAlg(A_3)_{R/}$ are idempotent; the codiagonal is detected by the diagonal on mapping animae |
| T54 | $R[W^{-1}]$ is $\aleph_1$-compact for every countable family of controlled compact arrows $W$ | Expected, with a finite model check remaining | It suffices to prove that the free walking-arrow-to-walking-equivalence algebra is $\aleph_1$-compact; base change and countable colimits then preserve compactness |
| T55 | The semantic saturation of the walking localization agrees with the higher thick tensor saturation used by the motivic defect congruence | Open comparison | The pushout imposes all equations forced by maps of controlled presentable $2$-categories; it must be compared with the finite-pushout and tensor closure seen by $\Uloc$ |
| T56 | $A_3$ is shift-trivial and categorical ideals $I\hookrightarrow R$ admit idempotent commutative quotients $R/I$ | Theorem in the unrestricted presentable-module model; fixed-cutoff comparison remains | Liang--Zou prove shift-triviality of $\Pr^L_V$ and construct quotients by ideals in every shift-trivial presentably symmetric monoidal category |
| T57 | The radical categorical ideals in the unit of $A_3$ form an $\aleph_1$-coherent frame $\operator{Zar}(A_3)$ | Formal from Liang--Zou after the fixed-cutoff model comparison | A compact ideal is the image of a map $X\to R$ with $X$ $\aleph_1$-compact |
| T58 | Every compact localization $R\to S$ in the draft is a normal quotient by a categorical ideal | Open and stronger than necessary | The draft assumes epimorphism in $\CAlg(A_3)$; Liang--Zou classify those whose underlying map in $A_3$ is a normal epimorphism |
| T59 | An epimorphism in $\CAlg(A_3)$ is automatically an epimorphism, or a normal epimorphism, in $A_3$ | False shortcut | Only the converse from an underlying epimorphism to an algebra epimorphism is formal; ordinary ring localizations already show the reverse implication fails generally |
| T60 | Compact normal quotients form a dense subsite of $\Loc_3^c(R)$ | Open, and sufficient in place of T58 | Density would identify the geometric locale from the normal quotient subsite without classifying every localization as a quotient |
| T61 | On compact normal quotients, geometric covers agree with radical categorical-ideal covers | Open higher nilpotence theorem | Geometric covers give joint conservativity; the converse comparison is the ring-height-$3$ analogue of ABCSS and Kock--Pitsch |
| T62 | A motivic prime gives a point of the geometric spectrum by passing through a prime categorical ideal and the dense normal quotient subsite | Revised decisive bridge | Requires T40, extension of the small motivic ideal to a controlled presentable categorical ideal, and T60--T61; no single compact algebra representing the prime is required |
| T63 | For a motivic prime $\mathfrak q$, the class $\mathcal A_{\mathfrak q}=\{C\mid\Uloc(C)\in\mathfrak q\}$ is a prime radical tensor ideal on the Morita core, and $W_{\mathfrak q}$ consists of arrows whose categorical cofiber lies in $\mathcal A_{\mathfrak q}$ | Formal on the core where the cofiber is defined | Strong multiplicativity and finite-pushout preservation of $\Uloc$ |
| T64 | The controlled presentable tensor closure of $\mathcal A_{\mathfrak q}$ is a prime categorical ideal $I_{\mathfrak q}\hookrightarrow R$ in $A_3$ | Open completion theorem | Must prove presentability, internal left-adjointability, cutoff preservation, primeness after completion, and agreement of semantic inversion with $W_{\mathfrak q}$ |
| T65 | A semantically saturated prime congruence selects a member of every finite geometric cover | Conditional formal lemma | If no member is selected, choose one nonprime kernel arrow per member, form their pushout product, and use joint conservativity plus primeness for a contradiction |
| T66 | A locale point canonically determines a unique map to a pointlike residue $3$-ring | False shortcut | Point filters and residue realizations are distinct; Barthel--Hyslop--Ramzi show that the homological-to-Balmer comparison need not be injective, while under an enhancement hypothesis homological primes do admit pointlike realizations |

## 3. Immediate proof targets

1. Characterize the essential image of
   $\Mod_{(-)}(A_2)\colon\CAlg(A_2)\hookrightarrow\CAlg(A_3)$ among
   localizations of $R$ directly in terms of the counit
   $\Mod_{\End_S(\mathbb 1)}(A_2)\to S$.
2. Prove that this essential image agrees with the ring-height-$3$ smashing
   localizations, including all cutoff conditions.
3. Specialize the higher rigidity-closure question to an idempotent algebra
   $S\in\CAlg(A_3)$ under the unit and look for a direct proof using the
   idempotence $S\otimes S\simeq S$.
4. Determine whether $\aleph_1$-compactness of $R\to S$ forces enough
   dualizability to imply rigidity of $S$.
5. Compute the $\aleph_1$-compact objects and compact $1$-morphisms of the
   relevant small core of $1\Pr_{\mathbb S}$.
6. Classify tractable idempotent coalgebras
   $C\in\coIdem(A_2)$ and determine when $\coMod_C(A_2)$ gives a compact
   ring-height-$3$ localization.
7. Determine which such open-side localizations are not $1$-proper, hence are
   genuinely ring-height-$3$.
8. Fix an essentially small tensor-stable core of $\Mot_\loc$ compatible with
   the $\aleph_1$ Morita core and begin computing its prime tensor ideals.
9. Construct the walking-arrow localization in the fixed-cutoff model and
   prove the compactness statement T54.
10. Verify the application of Liang--Zou's shift-trivial quotient theorem to
    $A_3$, then test normality or density via T58 and T60.
11. Extend one explicit $\THH$-chromatic ideal from the Morita core to a
    categorical ideal of $A_3$, testing every condition in T64.
12. Compare Mazel-Gee--Stern's presentable stable $2$-categories with the
    Stefanich model used in the notes before treating $\Mot_{2,1}$ as a
    candidate target.

## 4. Candidate counterexample tests

For each proposed target $S$, including one obtained from a coalgebra in
$A_2$, check the following in order.

1. Is $S$ an object of $\CAlg(A_3)$, rather than merely a stable presentable
   $\infty$-category?
2. Does it receive the unique 3-ring map $R\to S$?
3. Is $S\otimes_R S\to S$ an equivalence?
4. Is $R\to S$ $\aleph_1$-compact in the slice, and is $S$ itself in the
   compact core used by the geometry?
5. Is the target non-rigid?
6. Does the counit
   $\Mod_{\End_S(\mathbb 1)}(A_2)\to S$ fail to be an equivalence?
7. Can geometric covers involving $S$ be tested by a manageable conservative
   family?

Only a candidate passing checks 1 through 6 supplies a genuinely new
admissible localization.

## 5. Possible classification outcomes

1. **Chromatic collapse.** Rigidity closure holds for $R$, every compact
   localization is inherited, and the compactness comparison reduces the site
   to the chromatic site.
2. **Enlarged inherited spectrum.** Rigidity closure holds, but
   $\aleph_1$-compact ring-height-$2$ localizations are more numerous than ABCSS
   principal localizations. The problem is then a countable chromatic or
   telescope-type classification, not a genuinely 3-categorical one.
3. **Genuine ring-height-$3$ spectrum.** A compact non-rigid idempotent target
   exists. One must then develop prime tensor congruences and new residue
   3-rings.
4. **Open-side enlargement.** The new compact ring-height-$3$ localizations are generated by
   $1$-etale injections classified by coalgebras in $A_2$. The resulting
   topology might be a constructible refinement of the chromatic topology,
   but this requires a separate computation.

## 6. Next session entry point

The most focused bridge question is T60:

> Do compact normal quotients of $R=1\Pr_{\mathrm{st}}$ form a dense subsite
> of the compact geometric localization site?

This is weaker than asking that every compact localization be normal. A
positive answer, together with T61, identifies the underlying locale with the
radical categorical-ideal frame. In parallel, T54 is the smallest concrete
construction to verify in the fixed-cutoff model.
