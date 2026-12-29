# Redesign of the higher Zariski appendix

This note records the decisions made while revising the appendix “Higher
Zariski geometry of Gestalten” in `Gestalten Notes.tex`. It is intended as a
stable entry point for later sessions.

## 1. Indexing convention

The ring index is now the categorical height of the commutative algebra:

$$
\Ring_n(A):=\CAlg(A_n),\qquad n\geq 1.
$$

An internal $n$-ring therefore presents an $(n-1)$-affine Gestalt. If
$R\in\Ring_n(A)$ and $Y_R\to X=\Gest(A)$ is the associated affine Gestalt,
then

$$
(\Oo(Y_R)/A)_{n-1}=R,
\qquad
\Oo(Y_R)_n\simeq\Mod_R(A_n).
$$

For the sphere Stefanich ring this gives:

1. Internal $1$-rings are commutative ring spectra.
2. Internal $2$-rings are stable presentably symmetric monoidal categories.
3. Internal $3$-rings are stable presentable symmetric monoidal
   $2$-categories.

In particular, the monoidal $2$-category $\PrL_{\mathrm{st}}$ is naturally a
$3$-ring. The earlier appendix indexed rings by affine height, so every ring
index there was one too small.

## 2. Three kinds of localization

The revised appendix separates the following notions.

1. An **algebraic localization** is an epimorphism
   $R\to S$ in $\CAlg(A_n)$, equivalently an idempotent commutative
   $R$-algebra. Geometrically it is an $(n-1)$-proper injection
   $Y_S\hookrightarrow Y_R$.
2. A **smashing localization** at ring height $n\geq2$ is induced one
   categorical level lower. Geometrically it is an $(n-2)$-proper injection,
   and algebraically it is classified by an idempotent algebra in
   $\Oo(Y_R)_{n-1}$.
3. An **open immersion at ring height $n$** is an $(n-1)$-etale injection,
   classified by an idempotent coalgebra in $\Oo(Y_R)_n$. It is generally only
   $n$-affine and hence becomes an algebraic localization at ring height
   $n+1$.

An algebraic localization need not automatically exhibit the underlying
functor as a reflective Bousfield localization. Kernel language is justified
only when such a reflective presentation is known.

## 3. Three kinds of cover test

The revised appendix also separates:

1. A **geometric cover**, defined by surjectivity of
   $\coprod_iY_{S_i}\to Y_R$. These generate the topology
   $\tau_n^{\mathrm{geom}}$. Descent is automatic by the definition of a
   surjection of Gestalten.
2. A **module-conservative family**, detected by the base-change functors
   $\Mod_R(A_n)\to\Mod_{S_i}(A_n)$.
3. For $n\geq2$, a **support-conservative** or **nil-conservative** family,
   detected in the underlying $(n-1)$-category $\Oo(Y_R)_{n-1}$.

Every geometric cover is module-conservative and support-conservative where
the latter is defined. The converses require descent theorems and can fail for
non-rigid $2$-rings. The nil-conservative coverage of ABCSS should therefore
not be silently identified with the geometric topology.

At ring height $1$, the former definition of support-conservativity would
have lived at anima level and was not meaningful as categorical
conservativity. The correct useful condition there is module-conservativity.

## 4. Rigidity and the corrected shifts

For $n\geq2$, an internal $n$-ring is defined to be rigid when its affine
Gestalt is $(n-2)$-proper over the base. A localization between rigid
$n$-rings is then smashing. For a rigid family, geometric covering can be
tested on

$$
\Oo(Y_R)_n\simeq\Mod_R(A_n),
$$

rather than on the general detection level $\Oo(Y_R)_{n+1}$. The further
comparison with support-conservativity in $\Oo(Y_R)_{n-1}$ is not formal.

## 5. What the spectrum of $\PrL_{\mathrm{st}}$ first asks for

The first classification problem is:

> Classify $\aleph_1$-compact idempotent commutative
> $\PrL_{\mathrm{st}}$-algebras in $\Ring_3(A)$, equivalently compact
> $2$-proper injections into its associated $2$-affine Gestalt, and determine
> the geometric covering relations among them.

This is not initially a classification of thick subcategories. The smashing
part is controlled one level lower and may admit a description by tensor
ideals under rigidity or telescope-type hypotheses. For a general
ring-height-$3$ localization, the likely support-theoretic object is instead
a radical tensor congruence of compact $1$-morphisms.

## 6. How Lurie's spectrum specializes

For the small geometry

$$
\Gg_n^{\mathrm{geom}}(A)
=\bigl((\Ring_n(A)^{\aleph_1})^{\mathrm{op}},
\text{ compact localizations},\tau_n^{\mathrm{geom}}\bigr),
$$

Lurie's algebra category is

$$
\Alg_n^{\mathrm{Lur}}(A)
=\Ind_\omega(\Ring_n(A)^{\aleph_1}).
$$

The absolute spectrum is the left adjoint to structured global sections. If
$R$ is represented by an $\aleph_1$-compact internal ring, its pro-admissible
site reduces to the ordinary site $\Loc_n^c(R)$ of compact localizations out
of $R$. Thus

$$
\Spec^{\Gg_n^{\mathrm{geom}}(A)}(R)
\simeq
(\Shv(\Loc_n^c(R)),\mathcal O_R),
$$

where, for each compact test ring $T$,

$$
\mathcal O_R(Y_T)(R\to S)
\simeq
\Hom_{\Ring_n(A)}(T,S).
$$

The geometric descent theorem shows that this evaluation presheaf is already
a sheaf, and its global sections recover $R$. The points of the underlying
locale are the $\tau_n^{\mathrm{geom}}$-prime filters of compact
localizations. A point $x$ has stalk

$$
R_x\simeq\colim_{(R\to S)\in x}S.
$$

This colimit is intrinsically formed in $\Alg_n^{\mathrm{Lur}}(A)$; the
comparison functor below supplies its associated internal ring.

The object $\PrL_{\mathrm{st}}$ is the initial commutative algebra in $A_3$,
so it is $\aleph_1$-compact. Its Lurie spectrum is therefore already defined.
The $\aleph_1$ extension problem concerns arbitrary objects of $\Ring_n(A)$,
not this particular spectrum.

There is an adjunction

$$
L_n\colon
\Alg_n^{\mathrm{Lur}}(A)
\rightleftarrows
\Ring_n(A)\mathrel{:}\iota_n,
$$

where $\iota_n$ is fully faithful and $L_n$ realizes formal filtered
colimits. Thus every internal ring has a canonical formal Lurie spectrum.
What remains unavailable is an intrinsic spectrum--global-sections adjunction
whose global sections take values in $\Ring_n(A)$. Such an adjunction would
require an $\aleph_1$-analogue of the structured-topos formalism, or a
left-exactness theorem for the realization $L_n$ strong enough to descend
Lurie's construction.

## 7. Corrections to overstatements

The following points remain conditional or open.

1. The small $\aleph_1$-compact affine core defines a DAG V geometry, and
   genuine internal rings embed fully faithfully into its
   $\omega$-ind-completion. The realization back to internal rings need not
   be left exact.
2. The resulting geometric spectrum has not been compared with the ABCSS
   spectrum outside the rigid compactly generated subtheory.
3. The compactness of the height-shift functor
   $\Mod^A_n\colon\Ring_n(A)\to\Ring_{n+1}(A)$ is treated as an input.
4. Closure of rigid internal rings under algebraic localization remains open.
5. The realization and density discussion for rigid affines is conditional on
   this closure and on an effective density theorem.
6. A prime-tensor-congruence description of the ring-height-$3$ locale is a
   research target, not an established classification.

## 8. Next checks

1. Verify whether the compactness lemmas already proved in the notes really
   imply every compactness assertion used in the geometry theorem.
2. Compare the geometric topology with the support-theoretic topology in the
   rigid compactly generated subtheory.
3. Decide whether the geometric topology or the support-theoretic topology is
   the primary object for the intended spectrum.
4. Analyze rigidity closure for compact idempotent targets under
   $\PrL_{\mathrm{st}}$.
5. Formulate higher thick ideals or tensor congruences on a workable compact
   sub-$2$-category of $\PrL_{\mathrm{st}}$.
